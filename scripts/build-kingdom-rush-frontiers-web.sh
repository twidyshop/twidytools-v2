#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORK="${RUNNER_TEMP:-/tmp}/kingdom-rush-frontiers-web"
SOURCE="$WORK/KingdomRushFrontiers"
ENGINE="$WORK/Cocos2d-x-3.17.2_uwp"
BUILD="$SOURCE/emscripten-build"
APP_OUTPUT="$BUILD/bin/KingdomRush"
CHUNK_ROOT="$WORK/resource-chunks"
OUTPUT="$ROOT/games/strategy/Kingdom Rush Frontiers"

rm -rf "$WORK" "$OUTPUT"
mkdir -p "$WORK" "$OUTPUT"

echo "==> Fetching the complete Kingdom Rush Frontiers repository"
git clone --depth 1 https://github.com/exmex/KingdomRushFrontiers.git "$SOURCE"

echo "==> Removing the upstream non-English splash image; keep the original game and its assets"
python3 - "$SOURCE/Classes/Scene/LoadingScene.cpp" <<'PY'
import pathlib, sys
p = pathlib.Path(sys.argv[1])
s = p.read_text(encoding="utf-8")
old = """\tauto visibleSize = Director::getInstance()->getVisibleSize();
\tauto back = Sprite::create("Default@2x.png");
\tback->setRotation(-90.0f);
\tback->setPosition(Point(visibleSize.width/2,visibleSize.height/2));
\taddChild(back);"""
new = """\tauto visibleSize = Director::getInstance()->getVisibleSize();
\tauto back = LayerColor::create(Color4B(16, 21, 27, 255), visibleSize.width, visibleSize.height);
\taddChild(back, -1);"""
if old not in s:
    raise SystemExit("Could not find the exact upstream loading splash block; refusing to patch an unexpected source.")
p.write_text(s.replace(old, new, 1), encoding="utf-8")
print("Replaced Default@2x.png splash with a neutral English loading background.")
PY

echo "==> Normalizing case-only include mismatches from the original Windows project for Linux"
python3 - "$SOURCE/Classes" <<'PY'
import os, pathlib, re, sys
root = pathlib.Path(sys.argv[1]).resolve()
files = [p for p in root.rglob("*") if p.is_file()]
index = {p.relative_to(root).as_posix().lower(): p for p in files}
pattern = re.compile(r'(?m)^(\s*#\s*include\s*["<])([^">]+)([">])')
changed = 0
for source in files:
    if source.suffix.lower() not in {".h", ".hpp", ".hh", ".cpp", ".cc", ".c"}:
        continue
    original = source.read_text(encoding="utf-8", errors="replace")
    def replace(match):
        global changed
        include = match.group(2).replace("\\\\", "/")
        candidates = [source.parent / include, root / include]
        for candidate in candidates:
            try:
                relative = candidate.resolve().relative_to(root).as_posix()
            except ValueError:
                continue
            if candidate.exists():
                return match.group(0)
            target = index.get(relative.lower())
            if target:
                corrected = os.path.relpath(target, source.parent).replace(os.sep, "/")
                changed += 1
                return match.group(1) + corrected + match.group(3)
        return match.group(0)
    updated = pattern.sub(replace, original)
    if updated != original:
        source.write_text(updated, encoding="utf-8")
print(f"Corrected {changed} case-only include path(s) in the temporary build copy.")
PY

echo "==> Fetching the Cocos2d-x 3.17.2 Emscripten-enabled engine"
git clone --depth 1 https://github.com/jjinglover/Cocos2d-x-3.17.2_uwp.git "$ENGINE"

echo "==> Keeping the original game's Classes and Resources; replacing only the native engine with its web-capable 3.17.2 build"
rm -rf "$SOURCE/cocos2d"
mkdir -p "$SOURCE/cocos2d"
tar --exclude=.git -C "$ENGINE" -cf - . | tar -C "$SOURCE/cocos2d" -xf -

# Browser builds use Emscripten Fetch/Web APIs; they do not link the native libuv archive.
sed -i 's/^if(NOT OHOS)$/if(NOT OHOS AND NOT EMSCRIPTEN)/' "$SOURCE/cocos2d/external/CMakeLists.txt"

mkdir -p "$SOURCE/proj.emscripten"
cat > "$SOURCE/proj.emscripten/main.cpp" <<'CPP'
#include "../Classes/AppDelegate.h"

USING_NS_CC;

int main(int argc, char **argv)
{
    AppDelegate app;
    return Application::getInstance()->run();
}
CPP

cat > "$SOURCE/CMakeLists.txt" <<'CMAKE'
cmake_minimum_required(VERSION 3.16)

project(KingdomRushFrontiers LANGUAGES C CXX)

set(APP_NAME KingdomRush)
set(COCOS2DX_ROOT_PATH ${CMAKE_CURRENT_SOURCE_DIR}/cocos2d)
set(CMAKE_MODULE_PATH ${COCOS2DX_ROOT_PATH}/cmake/Modules/)
set(CMAKE_CXX_STANDARD 11)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

if(EMSCRIPTEN)
    set(CMAKE_EXECUTABLE_SUFFIX ".html")
    set(CMAKE_C_FLAGS "${CMAKE_C_FLAGS} -s FORCE_FILESYSTEM=1 -s FETCH=1 -s USE_GLFW=3 -s USE_LIBJPEG=1 -s USE_LIBPNG=1 -s USE_ZLIB=1 -s USE_FREETYPE=1")
    set(CMAKE_CXX_FLAGS "${CMAKE_CXX_FLAGS} -s FORCE_FILESYSTEM=1 -s FETCH=1 -s USE_GLFW=3 -s USE_LIBJPEG=1 -s USE_LIBPNG=1 -s USE_ZLIB=1 -s USE_FREETYPE=1")
endif()

include(CocosBuildSet)
add_subdirectory(${COCOS2DX_ROOT_PATH}/cocos ${ENGINE_BINARY_PATH}/cocos/core)

# Compile every game class from the original repository, not the sample
# HelloWorld-only source list in its desktop CMake template.
file(GLOB_RECURSE GAME_SOURCE CONFIGURE_DEPENDS
     "${CMAKE_CURRENT_SOURCE_DIR}/Classes/*.cpp")
file(GLOB_RECURSE GAME_HEADER CONFIGURE_DEPENDS
     "${CMAKE_CURRENT_SOURCE_DIR}/Classes/*.h")

if(EMSCRIPTEN)
    list(APPEND GAME_SOURCE "${CMAKE_CURRENT_SOURCE_DIR}/proj.emscripten/main.cpp")
endif()

add_executable(${APP_NAME} ${GAME_SOURCE} ${GAME_HEADER})
target_link_libraries(${APP_NAME} cocos2d)
target_include_directories(${APP_NAME} PRIVATE
    "${CMAKE_CURRENT_SOURCE_DIR}/Classes"
    "${COCOS2DX_ROOT_PATH}/cocos/audio/include"
    "${COCOS2DX_ROOT_PATH}/external"
)
setup_cocos_app_config(${APP_NAME})

if(EMSCRIPTEN)
    set_target_properties(${APP_NAME} PROPERTIES OUTPUT_NAME "index")
    set(EMSCRIPTEN_LINK_FLAGS
        "-lidbfs.js -s MIN_WEBGL_VERSION=2 -s MAX_WEBGL_VERSION=2 -s INITIAL_MEMORY=512MB -s ALLOW_MEMORY_GROWTH=1 -s MAXIMUM_MEMORY=2GB -s NO_EXIT_RUNTIME=1 --shell-file ${CMAKE_CURRENT_SOURCE_DIR}/index.html")
    set_target_properties(${APP_NAME} PROPERTIES LINK_FLAGS "${EMSCRIPTEN_LINK_FLAGS}")
    target_link_options(${APP_NAME} PRIVATE
        "-sEXPORTED_FUNCTIONS=[_cocos_ccdirector_pause,_cocos_ccdirector_resume,_cocos_ccdirector_step,_main]"
        "-sEXPORTED_RUNTIME_METHODS=[ccall,cwrap]"
    )
endif()
CMAKE

cat > "$SOURCE/index.html" <<'HTML'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <meta name="theme-color" content="#10151b">
  <title>Kingdom Rush Frontiers</title>
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; background: #10151b; }
    body { display: flex; align-items: center; justify-content: center; }
    #canvas { display: block; width: min(100vw, 177.8125vh); height: min(100vh, 56.238vw); background: #10151b; touch-action: none; outline: none; }
    #loading { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: #f3e6c8; font: 600 14px system-ui, sans-serif; background: #10151b; z-index: 5; }
    #loading progress { width: min(320px, 70vw); height: 8px; accent-color: #d7a94b; }
    #fullscreen { position: fixed; right: 12px; top: 12px; z-index: 6; border: 1px solid #b78b3b; border-radius: 8px; padding: 8px 12px; color: #fff2d2; background: #302719cc; font: 600 12px system-ui, sans-serif; }
    @media (orientation: portrait) { #canvas { width: 100vw; height: auto; max-height: 100vh; } }
  </style>
</head>
<body>
  <div id="loading"><div id="status">Loading Kingdom Rush Frontiers…</div><progress id="progress" value="0" max="100"></progress></div>
  <canvas id="canvas" oncontextmenu="event.preventDefault()" tabindex="-1"></canvas>
  <button id="fullscreen" type="button">Fullscreen</button>
  <script>
    var statusElement = document.getElementById('status');
    var progressElement = document.getElementById('progress');
    var Module = {
      preRun: [],
      postRun: [],
      canvas: document.getElementById('canvas'),
      print: function(text) { console.log(text); },
      printErr: function(text) { console.error(text); },
      setStatus: function(text) {
        statusElement.textContent = text || 'Starting game…';
        if (!text) document.getElementById('loading').style.display = 'none';
      },
      totalDependencies: 0,
      monitorRunDependencies: function(left) {
        this.totalDependencies = Math.max(this.totalDependencies, left);
        this.setStatus(left ? 'Loading game files… (' + (this.totalDependencies - left) + '/' + this.totalDependencies + ')' : 'Starting game…');
        progressElement.value = left ? this.totalDependencies - left : this.totalDependencies;
        progressElement.max = this.totalDependencies || 1;
      }
    };
    document.getElementById('fullscreen').addEventListener('click', function() {
      if (Module.requestFullscreen) Module.requestFullscreen(false, true);
    });
    function showGameError(title, detail) {
      var panel = document.getElementById('game-error');
      if (!panel) {
        panel = document.createElement('pre');
        panel.id = 'game-error';
        panel.style.cssText = 'position:fixed;z-index:99999;left:8px;right:8px;bottom:8px;max-height:42vh;overflow:auto;white-space:pre-wrap;word-break:break-word;padding:12px;border:1px solid #d66;border-radius:8px;background:#210d12;color:#ffe8e8;font:12px/1.45 monospace;';
        document.body.appendChild(panel);
      }
      panel.textContent = title + '\\n' + String(detail || 'No additional details');
      statusElement.textContent = 'Game error — diagnostic details shown below.';
    }
    Module.onAbort = function(reason) { showGameError('WASM ABORT', reason); };
    window.addEventListener('error', function(event) {
      showGameError('JAVASCRIPT ERROR', (event.message || event.type) + (event.filename ? '\\n' + event.filename + ':' + event.lineno + ':' + event.colno : '') + (event.error && event.error.stack ? '\\n' + event.error.stack : ''));
    });
    window.addEventListener('unhandledrejection', function(event) {
      showGameError('UNHANDLED PROMISE REJECTION', event.reason && (event.reason.stack || event.reason.message) || event.reason);
    });
  </script>
  <script src="resources-loader.js"></script>
  <script>
    Module.preRun.push(function() {
      addRunDependency('sync_writable_path');
      FS.mkdir('/cocos2dxWritablePath');
      FS.mount(IDBFS, {}, '/cocos2dxWritablePath');
      FS.syncfs(true, function(err) {
        if (err) console.error(err);
        removeRunDependency('sync_writable_path');
      });
    });
  </script>
  {{{ SCRIPT }}}
</body>
</html>
HTML

echo "==> Splitting the complete Resources folder into Vercel-safe data packages"
mkdir -p "$CHUNK_ROOT"
python3 - "$SOURCE/Resources" "$CHUNK_ROOT" "$SOURCE/resources-loader.js" <<'PY'
import pathlib, shutil, sys
source = pathlib.Path(sys.argv[1])
chunk_root = pathlib.Path(sys.argv[2])
loader = pathlib.Path(sys.argv[3])
files = sorted((p for p in source.rglob("*") if p.is_file()), key=lambda p: p.relative_to(source).as_posix())
limit = 28 * 1024 * 1024
chunks = []
current, size = [], 0
for path in files:
    file_size = path.stat().st_size
    if current and size + file_size > limit:
        chunks.append(current)
        current, size = [], 0
    current.append(path)
    size += file_size
if current:
    chunks.append(current)
if not chunks:
    raise SystemExit("No original game resources were found.")
if len(chunks) > 8:
    raise SystemExit(f"Unexpectedly large resource set: {len(chunks)} packages required.")
for index, group in enumerate(chunks):
    target = chunk_root / f"chunk_{index}"
    target.mkdir(parents=True, exist_ok=True)
    for path in group:
        destination = target / path.relative_to(source)
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, destination)
with loader.open("w", encoding="utf-8") as f:
    f.write("(function(){\n")
    for index in range(len(chunks)):
        f.write(f"document.write('<script src=\"resources_{index}.js\"></script>');\n")
    f.write("})();\n")
print(f"Prepared {len(chunks)} resource packages from {len(files)} original files.")
PY

echo "==> Configuring Cocos2d-x WebAssembly build"
emcmake cmake -S "$SOURCE" -B "$BUILD" -G Ninja \
  -DCMAKE_BUILD_TYPE=Release \
  -DDEBUG_MODE=OFF \
  -DBUILD_EDITOR_COCOSBUILDER=OFF \
  -DBUILD_EDITOR_COCOSTUDIO=OFF \
  -DBUILD_EDITOR_SPINE=OFF \
  -DBUILD_EXTENSIONS=OFF

echo "==> Compiling all original Kingdom Rush Frontiers C++ classes"
cmake --build "$BUILD" --parallel 2

for file in index.html index.js index.wasm; do
  if [[ ! -f "$APP_OUTPUT/$file" ]]; then
    echo "Missing expected WebAssembly build output: $APP_OUTPUT/$file" >&2
    find "$BUILD/bin" -maxdepth 4 -type f \( -name '*.html' -o -name '*.js' -o -name '*.wasm' \) -print
    exit 1
  fi
  cp "$APP_OUTPUT/$file" "$OUTPUT/$file"
done

cp "$SOURCE/resources-loader.js" "$OUTPUT/resources-loader.js"

echo "==> Packaging original game assets into separate files"
PACKAGER="$EMSDK/upstream/emscripten/tools/file_packager.py"
index=0
while [[ -d "$CHUNK_ROOT/chunk_$index" ]]; do
  python3 "$PACKAGER" "$OUTPUT/resources_$index.data" \
    --preload "$CHUNK_ROOT/chunk_$index@/" \
    --js-output="$OUTPUT/resources_$index.js" \
    --use-preload-cache
  index=$((index + 1))
done

echo "==> Build output"
du -sh "$OUTPUT"
ls -lh "$OUTPUT"
