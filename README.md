# 多时区时钟 (Multi Timezone Clock)

一个用于 GNOME 48（Debian 13 / Trixie）的 Shell 扩展：直接在桌面上显示多个时区的当前时间。

```
┌──────────────────────────────┐
│ 北京 ☀ 21°        15:42:07   │
│ UTC+8              12/12 五  │
│                              │
│ 伦敦 🌧 9°        07:42:07   │
│ UTC+0              12/12 五  │
│                              │
│ 纽约 ❄ -2°        02:42:07   │
│ UTC-5              12/12 五  │
└──────────────────────────────┘
```

## 功能

- 内置 410 个中英文时区城市（参考 `GlobalTimeZone/timezones.js` 整理），
  每个城市都对应到 OpenWeatherMap 城市 ID，可搜索选择
- 支持自定义显示名称（如 `Asia/Shanghai|北京|1816670`）
- 显示秒、12/24 小时制、日期（星期随时区与系统语言本地化）
- 显示每个时区的 UTC 偏移（自动处理夏令时）
- 四个屏幕角定位 + 自定义边距
- 字号、文字颜色、半透明背景及不透明度均可调
- 可选天气：从 OpenWeatherMap 获取每个城市的天气，显示在城市名后面，
  以符号图标 + 温度表示（可设置 API Key、刷新间隔和温度单位；不填 API Key 则完全关闭）
- 两种显示模式：
  - **桌面模式**（默认）：贴在壁纸上，位于所有窗口之后
  - **置顶模式**：始终显示在窗口之上
- 每秒只在秒/分钟边界唤醒一次，几乎不占 CPU

## 安装

```bash
cd ~/git/gnome-multi-timezone
./install.sh
```

脚本会编译 schema、把扩展复制到
`~/.local/share/gnome-shell/extensions/multi-timezone@jarrey/` 并启用它。

> **Wayland**：如果启用后没有立刻出现，注销并重新登录。
> 在 X11 上可以用 `Alt+F2` 输入 `r` 重启 Shell（会结束当前程序，建议先保存）。

## 配置

```bash
gnome-extensions prefs multi-timezone@jarrey
```

或打开「扩展」（Extension Manager）应用，点齿轮图标。

设置分为三页：

| 页面 | 内容 |
| --- | --- |
| 时区 | 添加/删除城市，从内置城市列表或其余 IANA 时区中选择（可搜索），为每项设置显示名称；所选城市同时决定天气城市 |
| 天气 | OpenWeatherMap API Key、天气开关、刷新间隔、摄氏/华氏 |
| 外观 | 屏幕角、边距、置顶模式、字号、颜色、日期/秒/偏移开关、背景不透明度 |

`zones` 中的每一项有可选的第三段，用来保存 OpenWeatherMap 城市 ID：

```text
Asia/Shanghai|北京|1816670
Europe/London|伦敦|2643743
America/New_York|纽约|5128581
```

只写 `Area/City` 或 `Area/City|显示名称` 的旧配置仍然可用；没有城市 ID 时会
沿用按城市名查询天气的旧行为，在设置界面重新选择城市即可写入对应 ID。

配置文件由 GSettings 保存，查看当前值：

```bash
gsettings --schemadir ~/.local/share/gnome-shell/extensions/multi-timezone@jarrey/schemas \
  get org.gnome.shell.extensions.multi-timezone zones
```

## 天气

天气使用 [OpenWeatherMap](https://openweathermap.org/) 的 Current Weather API：

1. 在 openweathermap.org 注册账号，创建一个免费的 API Key。
2. 打开扩展设置 →「天气」，把 Key 粘贴到「API Key」。
3. 状态显示「天气已启用」后，每个时区的城市名后面会出现图标和温度。

- 每个内置城市都在 `cities.js` 中对应一个 OpenWeatherMap 城市 ID（例如
  北京 `Asia/Shanghai` → `1816670`，上海 `Asia/Shanghai` → `1796236`），
  请求时使用 `?id=...`，因此同一时区下的不同城市也能显示各自正确的天气。
- `Pacific/Midway` 等 OpenWeatherMap 没有城市数据的条目不会查询天气；
  `六盘水` 在 OpenWeatherMap 中没有对应城市，使用最近可用的威宁（`1816028`）。
- 没有城市 ID 的旧配置仍按城市名查询；没有城市名的时区（`UTC`、`Etc/GMT+8`
  等）不会查询天气。
- API Key 留空时天气完全关闭：不显示图标，也不会发出任何网络请求。
- 默认每 **10 分钟**刷新一次，可在设置中改为 1–720 分钟。
- 城市名长短不一时，所有行的天气图标仍会对齐在同一列。
- 温度单位可选摄氏度（默认）或华氏度。
- 若 API Key 无效或网络不可用，时钟不受影响，只在 journal 中记录一次错误。

图标映射（OpenWeatherMap 图标代码 → GNOME 符号图标）：

| 代码 | 天气 | 图标 |
| --- | --- | --- |
| 01d / 01n | 晴 | `weather-clear-symbolic` / `weather-clear-night-symbolic` |
| 02d / 02n | 少云 | `weather-few-clouds(-night)-symbolic` |
| 03 / 04 | 多云 / 阴 | `weather-few-clouds-symbolic` / `weather-overcast-symbolic` |
| 09 / 10 | 阵雨 / 雨 | `weather-showers-scattered-symbolic` / `weather-showers-symbolic` |
| 11 | 雷雨 | `weather-storm-symbolic` |
| 13 | 雪 | `weather-snow-symbolic` |
| 50 | 雾 | `weather-fog-symbolic` |

> API Key 和其他设置一样以明文保存在本机 dconf
> （`/org/gnome/shell/extensions/multi-timezone/weather-api-key`），
> 不会上传到 OpenWeatherMap 以外的地方。

## 工作原理

- `extension.js` 用 `St.BoxLayout` + `St.Label` 构建一个纯展示（不接收输入）的控件。
- 默认把它加到 `Main.layoutManager._backgroundGroup`
  （GNOME 48 中是 `Meta.BackgroundGroup`，位于所有窗口之下），
  所以它像桌面小部件一样贴在壁纸上；置顶模式改用
  `Main.layoutManager.addChrome()`。
- 时间用 `GLib.DateTime.new_now_local().to_timezone(tz)` 计算，
  每次唤醒都重新计算，因此夏令时切换会自动生效。
- 定时器对齐到秒/分钟的边界，不显示秒时每分钟只唤醒一次。
- 天气用 libsoup 3 异步请求 OpenWeatherMap，优先按 `cities.js` 中的城市 ID
  查询（`?id=`），结果只缓存在内存里并按天气城市缓存；
  只有天气相关配置（Key、单位、城市列表）变化时才取消旧请求并重新获取，
  改字号、颜色等其他设置不会重复调用 API。

## 目录结构

```
gnome-multi-timezone/
├── metadata.json        # 扩展元信息
├── extension.js         # 桌面时钟本体
├── prefs.js             # 设置入口（ExtensionPreferences）
├── prefs-ui.js          # 设置界面（GTK4 / libadwaita）
├── cities.js            # 可选时区城市列表及 OpenWeatherMap 城市 ID
├── schemas/
│   └── org.gnome.shell.extensions.multi-timezone.gschema.xml
├── install.sh
└── README.md
```

> 桌面模式下控件被放进 `Meta.BackgroundGroup`，它位于 DING（桌面图标）的
> 透明窗口之下，所以即使装了桌面图标扩展，时钟依然可见。

## 调试

```bash
# 查看状态和错误
gnome-extensions info multi-timezone@jarrey

# 实时查看 Shell 日志
journalctl -f -o cat /usr/bin/gnome-shell
```

在 X11 会话中也可以按 `Alt+F2`，输入 `lg` 打开 Looking Glass，
在 `Errors` 标签查看异常。

常见问题：

- **桌面模式下看不到时钟**：桌面图标扩展（DING）会创建一个透明窗口，
  正常情况下时钟能透过它显示；若你的壁纸工具绘制了不透明窗口，请在设置里打开
  「显示在窗口之上」。
- **修改配置后没变化**：设置改动会立即重建控件；若 Shell 报错，
  用 `journalctl` 查看具体异常。
- **天气不显示**：先确认已在设置里填入 API Key 且「显示天气」已打开；
  再检查 journal 中是否有 `weather request ... failed`（常见原因是 Key 无效、
  API 尚未激活或网络不通）。城市名找不到时也不会显示天气。

## 卸载

```bash
gnome-extensions disable multi-timezone@jarrey
rm -rf ~/.local/share/gnome-shell/extensions/multi-timezone@jarrey
```
