#!/usr/bin/env bash
# 安装「多时区时钟」GNOME 扩展
set -euo pipefail

UUID="multi-timezone@jarrey"
SRC_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
EXT_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions/$UUID"
ENABLE=1

for arg in "$@"; do
    case "$arg" in
        --no-enable) ENABLE=0 ;;
        -h|--help)
            echo "用法: $0 [--no-enable]"
            echo "  --no-enable   只复制文件，不自动启用扩展"
            exit 0
            ;;
        *)
            echo "未知参数: $arg" >&2
            exit 1
            ;;
    esac
done

if ! command -v glib-compile-schemas >/dev/null 2>&1; then
    echo "错误：找不到 glib-compile-schemas，请先安装：" >&2
    echo "  sudo apt install libglib2.0-bin" >&2
    exit 1
fi

echo "==> 编译 GSettings schema"
glib-compile-schemas --strict --targetdir "$SRC_DIR/schemas" "$SRC_DIR/schemas"

echo "==> 安装到 $EXT_DIR"
rm -rf "$EXT_DIR"
mkdir -p "$EXT_DIR/schemas"
install -m 644 "$SRC_DIR/metadata.json" "$SRC_DIR/extension.js" "$SRC_DIR/prefs.js" \
    "$SRC_DIR/prefs-ui.js" "$SRC_DIR/cities.js" "$EXT_DIR/"
install -m 644 "$SRC_DIR/schemas/org.gnome.shell.extensions.multi-timezone.gschema.xml" "$EXT_DIR/schemas/"
glib-compile-schemas "$EXT_DIR/schemas"

if [[ $ENABLE -eq 0 ]]; then
    echo "已安装（未启用）。启用命令：gnome-extensions enable $UUID"
    exit 0
fi

if ! command -v gnome-extensions >/dev/null 2>&1 || [[ -z "${DBUS_SESSION_BUS_ADDRESS:-}" ]]; then
    echo "没有检测到正在运行的 GNOME 会话。"
    echo "登录后执行：gnome-extensions enable $UUID"
    exit 0
fi

# 如果扩展在“已禁用”列表里，先移除
if command -v python3 >/dev/null 2>&1; then
    python3 - "$UUID" <<'PY'
import ast, subprocess, sys

uuid = sys.argv[1]
raw = subprocess.check_output(
    ['gsettings', 'get', 'org.gnome.shell', 'disabled-extensions'], text=True).strip()
try:
    items = ast.literal_eval(raw.replace('@as ', ''))
except Exception:
    items = []

if uuid in items:
    items = [item for item in items if item != uuid]
    value = '[' + ', '.join("'%s'" % item for item in items) + ']'
    subprocess.check_call(['gsettings', 'set', 'org.gnome.shell',
                           'disabled-extensions', value])
PY
fi

echo "==> 启用扩展"
if gnome-extensions enable "$UUID" 2>/dev/null; then
    echo
    echo "完成！时钟应该已经出现在桌面上了。"
    echo
    echo "调整设置：gnome-extensions prefs $UUID"
    echo "或者打开「扩展」/「Extension Manager」应用。"
else
    echo
    echo "已安装，但当前会话没能自动启用。"
    echo "请注销后重新登录（Wayland），然后在「扩展」应用中打开它。"
fi
