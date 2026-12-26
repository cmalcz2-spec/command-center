"""Strong Base: the workout app's link to the hub's food log, plus its install page (/strong).

The phone app adds protein to the same food_log the Food page uses, and reads back what was logged anywhere
(photo meals included). It signs in with the phone widget's key. app.py calls register() once.
"""
from __future__ import annotations

import json
import re
from datetime import datetime, timedelta
from urllib.parse import quote

from flask import abort, jsonify, render_template_string, request, send_file

from collectors.common import ROOT
from hub import store

APK = ROOT / "strong-app" / "strong-base.apk"
SOURCE = "strong base"

PAGE = """{% extends "base.html" %}{% block body %}{% set page_title = "Strong Base" %}{% include "_page_head.html" %}
<main><section><h2>1 · Install the workout app</h2>
{% if has_apk %}<p><a class="btn" href="/app/strong-base.apk">Download Strong Base</a></p>
<p class="meta">Open the file on your phone. If it asks, allow your browser to install apps. If Play Protect warns you, that is because the app is not from the Play Store.</p>
{% else %}<p class="empty">The app file isn't here yet.</p>{% endif %}</section>
<section><h2>2 · Connect it <small>on the phone</small></h2>
<p><a class="btn" href="{{ pair }}">Connect Strong Base</a></p>
<p class="meta">Protein you log in the app then shows up on your Food page, and meals you snap here count toward your protein target. If you make a new widget key, connect again.</p></section></main>{% endblock %}"""


def _rows(days: int) -> list[dict]:
    return [{"id": r["id"], "d": r["at"][:10], "t": int(datetime.fromisoformat(r["at"]).timestamp() * 1000),
             "n": r["meal"] or "Meal", "g": round(r["protein_g"] or 0), "busy": r["status"] == "analyzing",
             "mine": r["source"] == SOURCE} for r in store.food_entries(days) if r["status"] != "failed"]


def _add(body: dict) -> int:
    name, cid, day = str(body.get("n", "")).strip()[:120], str(body.get("cid", "")), str(body.get("d", ""))
    try:
        grams, when = float(body.get("g")), datetime.strptime(day, "%Y-%m-%d").date()
    except (TypeError, ValueError):
        abort(400)
    if not name or not 0 < grams <= 300 or not re.fullmatch(r"[a-z0-9]{6,24}", cid) \
            or not timedelta(days=-1) <= store.today() - when <= timedelta(days=60):
        abort(400)
    tag = f'"cid": "{cid}"'
    with store._food() as con:  # the phone resends when an answer got lost: never log the same tap twice
        old = con.execute("SELECT id FROM food_log WHERE source=? AND instr(detail, ?)", (SOURCE, tag)).fetchone()
    if old:
        return old["id"]
    now = store.now()
    at = now if when == now.date() else now.replace(year=when.year, month=when.month, day=when.day, hour=12, minute=0, second=0)
    fid = store.add_food(None, "", SOURCE, meal=name, at=at.isoformat(timespec="seconds"))
    store.update_food(fid, protein_g=grams, detail=json.dumps({"cid": cid}))
    return fid


def register(app, login_required, widget_key_ok, widget_key, public_root) -> None:
    @app.route("/api/widget/strong/food", methods=["GET", "POST"])
    def strong_food():
        if not widget_key_ok():
            abort(401)
        if request.method == "POST":
            return jsonify(id=_add(request.get_json(silent=True) or {}))
        resp = jsonify(items=_rows(14), since=(store.today() - timedelta(days=13)).isoformat())
        resp.headers["Cache-Control"] = "no-store"
        return resp

    @app.delete("/api/widget/strong/food/<int:food_id>")
    def strong_food_delete(food_id: int):
        if not widget_key_ok():
            abort(401)
        with store._food() as con:  # only what the app itself logged; photo meals are removed on the Food page
            con.execute("DELETE FROM food_log WHERE id=? AND source=?", (food_id, SOURCE))
        return jsonify(ok=True)

    @app.get("/strong")
    @login_required
    def strong_page():
        pair = (f"intent://pair?url={quote(public_root(), safe='')}&key={quote(widget_key(), safe='')}"
                "#Intent;scheme=strongbase;package=app.strongbase;end")
        return render_template_string(PAGE, pair=pair, has_apk=APK.exists())

    @app.get("/app/strong-base.apk")
    @login_required
    def strong_apk():
        if not APK.exists():
            abort(404)
        return send_file(APK, mimetype="application/vnd.android.package-archive", as_attachment=True,
                         download_name="strong-base.apk")
