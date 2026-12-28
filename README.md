# HelloClyde Apps

PlaidBox v2 个人应用源。添加自定义源时，请复制完整索引地址。

```text
https://raw.githubusercontent.com/HelloClyde/plaidbox-apps/main/index.json
```

发布者公钥指纹（SHA-256）

```text
ed9f19b16bb56d105a97cba7444e52f22a1436d4a6ebfad97ce8d77ededa1ab5
```

## Pocket GBA · 0.3.1

[安装包](pkgs/pocket.gba-0.3.1.tpkg.tar.gz) · [20 款自制游戏的中文目录与直链](catalog.json)

AMD INFOZ 测试版。L4 伴生服务运行原生 mGBA，Chromium 负责 Canvas 画面、音频和输入，无 SDL 窗口。需要受信任的伴生服务权限，不申请网页 Root 命令接口。服务仅监听本机，降权后加载游戏。若显示「L4 服务未连接」，请检查安装源信任状态和伴生进程。原生版即时存档与 [旧版 0.2.1](pkgs/pocket.gba-0.2.1.tpkg.tar.gz) 不通用，保留旧数据库并尝试导入游戏缓存。请勿清除站点数据。

目录来自 [GBA Homebrew Hub](https://github.com/gbadev-org/games)，中文标题是便于选游戏的译名，游戏原文语言各异。各作品版权属于原作者，按原作品授权使用。安装包内没有商业 ROM。

- U 盘游戏支持 /mnt/usb 下的中文子目录。点「U 盘游戏」或按 RB 扫描，A 启动并缓存，B 返回。仅读取 192 字节至 32 MiB 的 .gba 文件，忽略隐藏目录、录像目录和符号链接。扫描上限为 12 层、3 万个目录项及 1500 款游戏。需授予 USB 媒体读取权限。
- 在游戏库点游戏，首次从 raw.githubusercontent.com 下载，失败后自动切换至 cdn.jsdelivr.net，随后可从「本地」启动。移除缓存保留即时存档。清除站点数据、卸载或更换浏览器配置可能导致内容丢失。
- 手机传游戏时，建议连接同一 Wi-Fi。车机点「手机传游戏」，手机扫描三分钟有效的二维码，选择有权使用的 .gba 文件（最大 32 MiB），车机核对文件名和大小后确认。传输完成后从本地列表打开。支持本地文件选择器的设备也可以使用「本地导入」。
- 手机页托管于 GitHub Pages。连接使用 PeerJS 公共信令和 Google STUN，文件通过 WebRTC 点对点传输，无文件中转服务器。网络隔离、信令不可达或车机禁用 WebRTC 时无法扫码传输。
- 在系统中配对标准蓝牙手柄后，按键激活。方向键或左摇杆选择，A 开始，B 返回。游戏中 Y 暂停，X 切换大画面，LT 存档，RT 读档，Start + Select 返回游戏库。手柄断开时暂停。需要 Chromium 能通过 Gamepad API 看到手柄。
- 仅供后排乘客在独占后屏环境下使用。行车权限是应用级，后排显示和断连处理均依赖外部插件。应用无法检测屏幕归属。桌面测试版，未经实车验证。

安装包包含前端源码。前端按 [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) 分发。[PlaidBox SDK](https://github.com/jiahao2333/PlaidBox-Apps) 用于打包。安装包 native-source 提供伴生服务源码与构建脚本。[mGBA 0.10.5](https://github.com/mgba-emu/mgba/tree/0.10.5) 采用 MPL-2.0。PeerJS 1.5.5 和 qrcode-generator 1.4.4 按 MIT 许可分发。项目与 Tesla 无隶属关系。

