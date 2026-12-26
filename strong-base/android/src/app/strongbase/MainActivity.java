package app.strongbase;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Shows the bundled Strong Base page and passes its food-log calls to the Command Center hub. */
public class MainActivity extends Activity {
    // Google's reserved host for bundled pages: a fixed address, so the saved log keeps its place.
    private static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html";
    private static final String API = "/api/widget/strong/";
    private final ExecutorService net = Executors.newSingleThreadExecutor();
    private WebView web;

    private SharedPreferences hub() { return getSharedPreferences("hub", MODE_PRIVATE); }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);   // the rest timer stays visible
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.addJavascriptInterface(new Phone(), "Phone");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                return HOST.equals(u.getHost()) ? asset(u.getPath().substring(1)) : null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                browse(r.getUrl());
                return true;
            }
        });
        setContentView(web);
        web.loadUrl(HOME);
        if (b == null) pair(getIntent());
    }

    private WebResourceResponse asset(String path) {
        String type = path.endsWith(".html") ? "text/html" : path.endsWith(".js") ? "text/javascript" : "image/jpeg";
        try {
            return new WebResourceResponse(type, type.startsWith("text") ? "utf-8" : null, getAssets().open(path));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, new ByteArrayInputStream(new byte[0]));
        }
    }

    private void browse(Uri u) {
        if (!"https".equals(u.getScheme()) && !"http".equals(u.getScheme())) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException ignored) { }
    }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); pair(i); }

    /** The "Connect" link on the hub's Strong Base page. Any web page could send one, so ask first. */
    private void pair(Intent i) {
        Uri u = i == null ? null : i.getData();
        if (u == null || !"strongbase".equals(u.getScheme())) return;
        final String url = u.getQueryParameter("url"), key = u.getQueryParameter("key");
        if (url == null || key == null || !(url.startsWith("https://") || BuildFlags.TEST)) return;
        new AlertDialog.Builder(this).setTitle("Connect to Command Center?")
                .setMessage("Protein you log here will be saved in the food log at " + Uri.parse(url).getHost() + ".")
                .setNegativeButton("Cancel", null)
                .setPositiveButton("Connect", (d, w) -> {
                    hub().edit().putString("url", url.replaceAll("/+$", "")).putString("key", key).apply();
                    web.evaluateJavascript("window.hubPaired&&hubPaired()", null);
                }).show();
    }

    /** Back goes to Today first, then leaves the app. */
    @Override public void onBackPressed() {
        String at = web.getUrl() == null ? null : Uri.parse(web.getUrl()).getFragment();
        if (at == null || at.isEmpty() || at.equals("today")) super.onBackPressed();
        else web.evaluateJavascript("location.hash='today'", null);
    }

    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.hubSync&&hubSync()", null);
    }

    @Override protected void onPause() { web.onPause(); super.onPause(); }

    @Override protected void onDestroy() { net.shutdown(); web.destroy(); super.onDestroy(); }

    final class Phone {
        @JavascriptInterface public boolean paired() { return hub().contains("key"); }

        @JavascriptInterface public void openFood() {
            String base = hub().getString("url", null);
            if (base != null) runOnUiThread(() -> browse(Uri.parse(base + "/food")));
        }

        /** Answers through window.hubReply(id, status, text). Status 0 means the hub could not be reached. */
        @JavascriptInterface public void call(int id, String method, String path, String body) {
            net.execute(() -> {
                int code = 0;
                String text = "";
                HttpURLConnection c = null;
                try {
                    if (!path.startsWith("food") || path.contains("..")) throw new IOException("path");
                    c = (HttpURLConnection) new URL(hub().getString("url", "") + API + path).openConnection();
                    c.setInstanceFollowRedirects(false);
                    c.setConnectTimeout(8000);
                    c.setReadTimeout(10000);
                    c.setRequestMethod(method);
                    c.setRequestProperty("Authorization", "Bearer " + hub().getString("key", ""));
                    if (body != null && !body.isEmpty()) {
                        byte[] out = body.getBytes("UTF-8");
                        c.setDoOutput(true);
                        c.setRequestProperty("Content-Type", "application/json");
                        c.setFixedLengthStreamingMode(out.length);
                        c.getOutputStream().write(out);
                    }
                    code = c.getResponseCode();
                    if (code == 200) {
                        InputStream in = c.getInputStream();
                        ByteArrayOutputStream buf = new ByteArrayOutputStream();
                        byte[] part = new byte[4096];
                        for (int n; (n = in.read(part)) > 0; ) buf.write(part, 0, n);
                        text = buf.toString("UTF-8");
                    }
                } catch (Exception e) {
                    code = 0;
                } finally {
                    if (c != null) c.disconnect();
                }
                final String js = "hubReply(" + id + "," + code + "," + JSONObject.quote(text) + ")";
                runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript(js, null); });
            });
        }
    }
}
