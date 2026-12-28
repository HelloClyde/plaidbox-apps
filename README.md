# HelloClyde Apps

PlaidBox v2 个人应用源。添加自定义源时，请复制完整索引地址。

```text
https://raw.githubusercontent.com/HelloClyde/plaidbox-apps/main/index.json
```

发布者公钥指纹（SHA-256）

```text
ed9f19b16bb56d105a97cba7444e52f22a1436d4a6ebfad97ce8d77ededa1ab5
```

## Pocket GBA · 0.1.1

离线 L1 测试版，后排乘客专用。支持触屏、键盘和本地即时存档。内置原创按键测试，不附带商业游戏。使用自己有权使用的 .gba 文件。桌面 Edge 已测试，车机文件选择器、跨源隔离和存档持久性仍需实机验证。

[安装包](pkgs/pocket.gba-0.1.1.tpkg.tar.gz) 包含完整的前端源码、图标和清单。解压后可用 [PlaidBox SDK](https://github.com/jiahao2333/PlaidBox-Apps) 的 pack 命令打包 pocket.gba 目录。安装包与索引均为 ECDSA P-256 签名。项目与 Tesla 无隶属关系。

前端采用 [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html)。未修改的 [mGBA-wasm 2.7.1](https://www.npmjs.com/package/@thenick775/mgba-wasm/v/2.7.1) 采用 [MPL-2.0](https://www.mozilla.org/MPL/2.0/)，[核心源码](https://github.com/thenick775/mgba/tree/feature/wasm)。

本版申请应用级行车权限。后屏独占和触控由外部插件提供，应用无法检测屏幕归属。仅适用于插件已接管、断连时不回退前屏的环境。未验证实车运行。
