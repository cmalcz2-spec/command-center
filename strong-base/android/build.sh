#!/usr/bin/env bash
# Builds strong-base.apk without Gradle, in a new folder build-<time>. Needs JAVA_HOME (17+), SDK (build-tools and
# platform 35) and KEYS, a private folder for the signing key. Keep that folder: updates only install when signed
# with the same key. TEST=1 also accepts http:// hubs, for the emulator only.
set -euo pipefail
cd "$(dirname "$0")"
: "${JAVA_HOME:?}" "${SDK:?}" "${KEYS:?}"
BT="$SDK/build-tools/35.0.0"; JAR="$SDK/platforms/android-35/android.jar"; X=""; [ -f "$BT/aapt2.exe" ] && X=.exe
[ -d ../img ] || { echo "Run ../get-photos.sh first"; exit 1; }
OUT="build-$(date +%Y%m%d-%H%M%S)"; mkdir -p "$OUT"/{assets,classes,src/app/strongbase}
cp -r ../index.html ../plan.js ../img "$OUT/assets/"
MAN=AndroidManifest.xml; FLAG=false
if [ "${TEST:-0}" = 1 ]; then FLAG=true; sed 's/android:allowBackup/android:usesCleartextTraffic="true" android:debuggable="true" android:allowBackup/' $MAN > "$OUT/M.xml"; MAN="$OUT/M.xml"; fi
echo "package app.strongbase; final class BuildFlags { static final boolean TEST = $FLAG; }" > "$OUT/src/app/strongbase/BuildFlags.java"
"$BT/aapt2$X" compile --dir res -o "$OUT/res.zip"
"$BT/aapt2$X" link -o "$OUT/a.apk" -I "$JAR" --manifest "$MAN" "$OUT/res.zip"
"$JAVA_HOME/bin/javac" -Xlint:-options -source 17 -target 17 -encoding UTF-8 -classpath "$JAR" -d "$OUT/classes" src/app/strongbase/*.java "$OUT"/src/app/strongbase/*.java
"$JAVA_HOME/bin/java" -cp "$BT/lib/d8.jar" com.android.tools.r8.D8 --release --min-api 26 --lib "$JAR" --output "$OUT" "$OUT"/classes/app/strongbase/*.class
(cd "$OUT" && "$JAVA_HOME/bin/jar" uf a.apk classes.dex assets)  # not aapt2 -A: on Windows it writes img\x.jpg, which Android cannot open
"$BT/zipalign$X" -f -p 4 "$OUT/a.apk" "$OUT/b.apk"
KS="$KEYS/strong-base.jks"
if [ ! -f "$KS" ]; then
  mkdir -p "$KEYS"; (umask 077; head -c 24 /dev/urandom | base64 | tr -d '/+=\n' > "$KEYS/strong-base.pass")
  "$JAVA_HOME/bin/keytool" -genkeypair -keystore "$KS" -alias sb -keyalg RSA -keysize 3072 -validity 10000 -storepass:file "$KEYS/strong-base.pass" -dname "CN=Strong Base"
fi
"$JAVA_HOME/bin/java" -jar "$BT/lib/apksigner.jar" sign --ks "$KS" --ks-pass "file:$KEYS/strong-base.pass" --out "$OUT/strong-base.apk" "$OUT/b.apk"
"$JAVA_HOME/bin/java" -jar "$BT/lib/apksigner.jar" verify "$OUT/strong-base.apk"
ls -l "$PWD/$OUT/strong-base.apk"
