# HelloClyde Apps

PlaidBox v2 个人应用源。添加自定义源时，请复制完整索引地址。

```text
https://raw.githubusercontent.com/HelloClyde/plaidbox-apps/main/index.json
```

发布者公钥指纹（SHA-256）

```text
ed9f19b16bb56d105a97cba7444e52f22a1436d4a6ebfad97ce8d77ededa1ab5
```

两个核心按需启动，尝试为宿主机及 Chromium 的两种网络环境分别建立回环监听。启动日志中的 READY 标明监听位置，PING authenticated 表示收到首个通过验证的探测请求。设计参考 [Root Cockpit](https://github.com/jiahao2333/PlaidBox-Apps/blob/main/src/cockpit_daemon.c) 和 [CarPlay](https://github.com/jiahao2333/PlaidBox-Apps/blob/main/src/carplay-d/src/netns.rs)。

## Pocket GBA · 0.4.4

优化触屏和手柄连按响应，合并单帧内重复按键，减少组合键切换时的请求。升级前请存档并退出游戏。可回退到 [0.4.3](pkgs/pocket.gba-0.4.3.tpkg.tar.gz)。

[安装包](pkgs/pocket.gba-0.4.4.tpkg.tar.gz) · [20 款自制游戏的中文目录与直链](catalog.json)

AMD INFOZ 测试版。原生 mGBA 负责运行游戏，Chromium 负责画面、音频和输入，无 SDL 窗口。本版使用 PlaidBox L4 的 host.root_exec 桥接和 fs.usb_media 权限，移除了常驻服务。打开游戏库不启动核心。点击游戏或扫描 U 盘时，页面调用包内启动助手，助手只接受启动动作和本机页面端口。核心降权后处理游戏和 U 盘文件。返回游戏库会暂停本局，页面可见时保留进度。请先即时存档，再点「退出游戏」并确认。退出或页面隐藏后约 90 秒无请求，核心自动结束，未存档进度可能丢失。

原生版即时存档与 [旧版 0.2.1](pkgs/pocket.gba-0.2.1.tpkg.tar.gz) 不通用，保留旧数据库并尝试导入游戏缓存。请勿清除站点数据。

目录来自 [GBA Homebrew Hub](https://github.com/gbadev-org/games)，中文标题是便于选游戏的译名，游戏原文语言各异。各作品版权属于原作者，按原作品授权使用。安装包内没有商业 ROM。

- U 盘游戏支持 /mnt/usb 下的中文子目录。点「U 盘游戏」或按 RB 扫描，A 启动并缓存，B 返回。仅读取 192 字节至 32 MiB 的 .gba 文件，忽略隐藏目录、录像目录和符号链接。扫描上限为 12 层、3 万个目录项及 1500 款游戏。需授予 USB 媒体读取权限。
- 在游戏库点游戏，首次从 raw.githubusercontent.com 下载，失败后自动切换至 cdn.jsdelivr.net，随后可从「本地」启动。移除缓存保留即时存档。清除站点数据、卸载或更换浏览器配置可能导致内容丢失。
- 手机传游戏时，建议连接同一 Wi-Fi。车机点「手机传游戏」，手机扫描三分钟有效的二维码，选择有权使用的 .gba 文件（最大 32 MiB），车机核对文件名和大小后确认。传输完成后从本地列表打开。支持本地文件选择器的设备也可以使用「本地导入」。
- 手机页托管于 GitHub Pages。连接使用 PeerJS 公共信令和 Google STUN，文件通过 WebRTC 点对点传输，无文件中转服务器。网络隔离、信令不可达或车机禁用 WebRTC 时无法扫码传输。
- 在系统中配对标准蓝牙手柄后，按键激活。方向键或左摇杆选择，A 开始，B 返回。游戏中 Y 暂停，X 切换大画面，LT 存档，RT 读档，Start + Select 返回游戏库。手柄断开时暂停。需要 Chromium 能通过 Gamepad API 看到手柄。
- 仅供后排乘客在独占后屏环境下使用。行车权限是应用级，后排显示和断连处理均依赖外部插件。应用无法检测屏幕归属。桌面测试版，未经实车验证。

安装包包含前端源码。前端按 [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) 分发。[PlaidBox SDK](https://github.com/jiahao2333/PlaidBox-Apps) 用于打包。安装包 native-source 提供按需启动核心源码与构建脚本。[mGBA 0.10.5](https://github.com/mgba-emu/mgba/tree/0.10.5) 采用 MPL-2.0。PeerJS 1.5.5 和 qrcode-generator 1.4.4 按 MIT 许可分发。项目与 Tesla 无隶属关系。


## GAM4980 · 0.2.2

[安装包](pkgs/pocket.gam-0.2.2.tpkg.tar.gz) · 独立 L4 应用，支持 AMD INFOZ、原生核心、Chromium 显示、触控与标准手柄。仅限外部插件独占后屏环境下的乘客使用，应用自身不判断屏幕归属。未经实车验证。

本版使用 PlaidBox L4 的 host.root_exec 桥接和 fs.usb_media 权限，移除了常驻服务。打开游戏库不启动核心。点击游戏或扫描 U 盘时，页面调用包内启动助手，助手只接受启动动作和本机页面端口。核心降权后处理游戏和 U 盘文件。返回游戏库会暂停本局，页面可见时保留进度。请先即时存档，再点「退出游戏」并确认。退出或页面隐藏后约 90 秒无请求，核心自动结束，未存档进度可能丢失。

游戏底栏点「配色」可在纸白、纯黑白和夜间之间切换，自动记住选择。首次启动自动载入《伏魔记》《三国霸业》（正式版）《魔塔》及两份词典系统文件，无需先插 U 盘。已有本地系统文件和即时存档会保留。游戏及系统数据的权利归各自权利人，模拟器的开源许可证不覆盖这些数据。

点「扫描 U 盘」或按 RB 可识别额外 .gam 文件（最大 1920 KiB），点开后缓存。请勿混放多套同名系统文件。仅扫描 /mnt/usb，不写 U 盘。A 确认、B 返回、L/R 翻页、Y 暂停、X 放大、LT/RT 即时存读档、Start + Select 回游戏库。退出前手动即时存档，清除站点数据可能丢失游戏及进度。

核心来自 [GAM4980](https://github.com/ThisBoringWorld/gam4980/tree/eeaa531b55e7127ab4b5e0bdc5ceba686df59c6a)，按 GPL-3.0 提供修改后的源码和许可。前端按 AGPL-3.0 分发。安装包内 native-source 提供完整按需启动核心源码及 Linux 构建脚本。已在 Linux Chromium 测试三款游戏启动和即时存读档，未验证全流程及声音。

## 行车取证 · 0.4.1

[PlaidBox 安装包](pkgs/pocket.dash-0.4.1.tpkg.tar.gz) · AMD INFOZ，行驶中仅供乘客操作，驾驶员请勿观看或操作。录像剪辑、分享和举报备忘功能不限城市，与公安机关无隶属关系。没有接入官方提交接口。

乘客可提前打开[手机记点](https://helloclyde.github.io/plaidbox-apps/dash.html#mark)。点击「记录此刻」会记录手机时间，并请求一次手机定位。定位不一定是事发地点，请核实并在离开页面前复制备忘。记点不会锁定或保存录像。

1. 授予 L4 宿主助手、行车使用、USB 读取及网络权限。应用按需启动本机只读服务，扫描 /mnt/usb 下的 TeslaCam 录像。可以按日期、文件名、录像分类和摄像头筛选。单文件不超过 256 MiB，最多列出 8000 条。部分机型可能不支持本地文件选择或视频解码。
2. 点按缩略图定位，拖动黄色左右手柄设定起止时间，点「截取片段」。同一目录同一开始时间的前后左右录像会合并为一组，切换镜头可保留选段，每次导出一路。时间默认根据文件名和片内时间推算，可能与真实时间有偏差。有数据时默认显示车况，可单独关闭并记住选择。蓝色方向盘代表自动转向或自动驾驶，灰色表示未启用转向辅助。蓝色车速表示自适应巡航，绿条显示加速踏板开度，红色表示制动。按 [Tesla 公开字段](https://github.com/teslamotors/dashcam/blob/master/dashcam.proto) 读取兼容的 H.264 录像中的车速、加速踏板、制动和辅助驾驶状态。任一叠加开启时，需浏览器支持 WebCodecs 解码与 H.264 编码，导出的是加工副本。两项都关闭时保留原始音视频编码，起点向前对齐关键帧。原片及无叠加片段可能含有 GPS 等隐私数据。剪辑副本不保留所有容器元数据和遥测。原片不会被修改。
3. 选择「发送原片」或「扫码传片段」，手机浏览器扫码，核对配对码后在车机确认。五分钟内完成传输。使用公共 PeerJS 信令和 Google STUN 建立 WebRTC 连接，视频直接传给配对设备。建议用同一 Wi-Fi，网络隔离或信令服务不可用时可能失败。手机接收页在本站 docs/dash.html。
4. 手机保存视频，填写并复制备忘。如需举报，请通过事发地交管部门公布的渠道提交。请保留原片，并核对当地的受理范围、时限和材料要求。传到手机不会自动提交举报。

本地测试版，未实车验证。包含本机核心源码、构建脚本及剪辑模块源码。剪辑使用 [Mediabunny 1.66.8](https://www.npmjs.com/package/mediabunny/v/1.66.8)（MPL-2.0），传输使用 PeerJS 及 qrcode-generator（MIT）。应用自有源码按 AGPL-3.0 发布。

## 车机 WiFi 热点 1.0.10（HelloClyde 适配版）

基于 [KumamotoX 1.0.3](https://github.com/KumamotoX/tesla-wifi-hotspot-plaidbox/tree/49e0cf8ce5f1babde54816c797743f24ac4079bb) 修改。仅限 INFOZ，使用 L4 伴生服务。首次使用请设置并保存密码，再手动开启。行驶中支持乘客打开应用、查看状态和切换热点。驾驶员请停车后操作。后续服务重启会恢复上次开关状态。优先共享车机蜂窝网络，无蜂窝路由时使用默认网络。

使用独立配置和虚拟网卡，直接调用系统无线服务。固件权限及无线硬件可能限制热点启动或与 CarPlay 同时使用。尚未实车验证。与上游共用应用 ID，切换版本前请先关闭原热点。许可和第三方声明随包提供。

## 车模库 · 0.3.0 实验版

[软件下载 · 6.72 MB](pkgs/clyde.models-0.3.0.tpkg.tar.gz) · [16 款独立模型包](models/clyde.models/) · [源码和操作说明](https://github.com/HelloClyde/tesla-models) · 仅适配 INFOZ Model Y 2026.26.200.11，需 PlaidBox L4。

软件与模型分开下载。安装后可离线浏览 46 张图片和两款互动预览。选择车模，点「下载模型」只获取这一款。文件校验通过后可离线应用，未使用的本地模型可单独删除。下载不会切换引擎或重载画面。已下载的同版模型在软件更新后可继续使用。

模型与 0.2.1 内容相同，保留已在实车确认的苏-27 涂装和尺寸修复。0.3.0 下载与应用流程已做本地测试，待实车确认。旧版用户在 P 挡恢复原厂后再升级，首次使用需单独下载所选车模。应用车模及切换引擎会重启行车可视化服务，期间画面可能短暂消失。模型轮廓不代表车辆边界。出现异常时请保持驻车并恢复原厂。

原有素材来自 [ARC10](https://github.com/981773252/tesla-usb-root-mark-panel/releases/tag/v1.0.9) 和 [Roadster Mod](https://github.com/bzmaii/roadster-mod)。
