<div align="center">


🌐 **网站：** https://trongnguyenn111.github.io/iphone-toolkit/
<img src="icons/icon-512.png" width="120" alt="iPhone Toolkit 图标">

# iPhone Toolkit Việt Nam

**只收录官方开源工具的 iPhone 工具目录——越南语文档，数据如实标注。**

[English](README.md) | [Tiếng Việt](README.vi.md) | **中文**

[安全侧载指南](docs/sideload-an-toan.md) · [iCloud 安全](docs/an-toan-icloud.md) · [添加工具](docs/them-cong-cu.md) · [贡献指南](CONTRIBUTING.md) · [TikTok 脚本](docs/TIKTOK.md)

[![stars](https://img.shields.io/github/stars/trongnguyenn111/iphone-toolkit?style=flat)](https://github.com/trongnguyenn111/iphone-toolkit/stargazers)
[![license](https://img.shields.io/github/license/trongnguyenn111/iphone-toolkit?style=flat)](LICENSE)

<img src="docs/demo/desktop-1200-demo.png" width="720" alt="iPhone Toolkit 桌面界面：56 个工具、收藏与 3 工具对比栏">

<sub>由真实界面与数据自动渲染（Chromium 140，1200px）——不是真实 iPhone 的照片。移动端 390px：<a href="docs/demo/mobile-390-demo.png">docs/demo/mobile-390-demo.png</a>。</sub>

</div>

**iPhone Toolkit Việt Nam** 是 **56 个官方开源 iPhone 工具、8 个分类**的精选目录，
附越南语文档：无声调搜索、按你的 iOS 版本筛选、收藏、3 个工具并排对比，以及用自己
的个人 Apple ID 安全侧载的指南。没有官方来源的数据标注为 **"Chưa rõ"（未知）**——
绝不猜测。

## 安装

| 平台 | 安装方式 | 状态 |
|---|---|---|
| iPhone（Safari） | 打开 Toolkit 页面，然后**分享 → 添加到主屏幕**（PWA，目录可离线使用） | 已在 Chromium headless 390px 测量；尚未在真实 iPhone 上测试 |
| 任意电脑（本地） | 克隆仓库并启动静态服务器——命令见下 | 已在本地验证（schema 0 错误，56/56 链接 200） |
| 工具本身 | 每个条目链接到工具的**官方**仓库/发布页；用你自己的 Apple ID 从那里安装 | 每个工具的许可证/iOS 数据见目录 |

```bash
git clone https://github.com/trongnguyenn111/iphone-toolkit.git
cd iphone-toolkit
python3 -m http.server 8000
# 然后打开 http://localhost:8000
```

## 为什么用 iPhone Toolkit

- **只收录官方来源。** 每个条目链接到原作者仓库并标注真实许可证——没有破解 IPA、
  没有共享企业证书、没有 hack 脚本/key。
- **数据如实。** `ios_min` 有官方来源 47/56 条，iPhone 11 支持有来源 7/56 条；其余
  标注 **"Chưa rõ"** 而不是猜测，有来源的条目都记录来源 URL + 检查日期。
- **为越南用户而做。** 无声调搜索（`gia lap` 找到 `giả lập`）、越南语安全侧载与
  iCloud 安全指南、每个工具的风险说明。
- **可离线使用。** PWA 预缓存整个目录（56/56 个工具，0 个 CDN 请求）；只有工具的
  下载链接需要网络。

## 1 分钟上手 🚀

1. 在 Safari 打开 Toolkit 页面（网页版），或按下方*本地运行*在本机运行。
2. 输入 `gia lap`（无声调）→ 选择**你的 iOS 版本**按设备筛选。
3. 点某个工具查看官方链接/许可证/风险；点爱心存入**收藏**。
4. 最多选 **3 个工具**并排**对比**，再决定是否安装。
5. **像 App 一样安装：** Safari → **分享 → 添加到主屏幕**（PWA，目录可离线使用）。

想拍介绍视频？现成 30–45 秒脚本：[docs/TIKTOK.md](docs/TIKTOK.md)（越南语）。

## 功能与项目范围

在内容与数据范围上，项目聚焦以下方面（具体界面呈现可能随实际部署而变化）：

- **工具目录查询：** 开源 iPhone 工具目录，数据存于 `data/tools.json`。
- **无声调搜索与 iOS 筛选：** 越南语无声调搜索（例如输入 `gia lap` 找到 `giả lập`/模拟器工具），按设备 iOS 版本筛选（`ios_min` 未知的条目保留并标注 `? iOS chưa xác minh`），以及实时结果计数。
- **收藏与并排对比：** 收藏保存在本地 `localStorage`，**仅收藏**快速筛选，最多选 **3 个工具**以表格并排对比（分类、最低 iOS、iPhone 11、许可证、安装方式、风险、验证日期、官方链接），带清除选择按钮和清晰的越南语空状态。
- **许可证与系统要求信息：** 开源许可证、官方发布来源和 iOS 要求（原作者公布时）。
- **安全侧载指南：** 讲解如何用自己的 Apple ID 签名安装应用，尽量降低设备风险。
- **iCloud / Apple ID 账号安全：** 如何识别未授权登录、设备丢失时怎么办、如何避免钓鱼链接。
- **社区可扩展：** 为贡献、验证和新增开源工具制定清晰标准。

## 界面截图

> **诚实说明：** 以下图片由 **Chromium 140 headless** 直接渲染 `index.html` 并使用真实 `data/tools.json` 数据自动截取，视口为桌面（`1200px`）和移动（`390px`）——不是实体 iPhone 截图。

### 桌面界面（1200px — 56 个工具、收藏与 3/3 对比栏）

![iPhone Toolkit Việt Nam 桌面界面，56 个工具、收藏和 3 工具对比栏](docs/demo/desktop-1200-demo.png)

### 移动界面 390px（纯黑背景，56 个工具 / 8 个分类 / 47 条有来源的 `ios_min`）

![移动界面 390px，纯黑背景，显示 56 个开源工具、8 个分类和 47 条有来源的 ios_min](docs/demo/mobile-390-demo.png)

## 本地运行

这是静态网站，无需复杂的数据库配置：

1. **直接打开：** 在电脑浏览器打开项目主 HTML 文件。
2. **静态服务器（推荐）：** 在项目根目录打开终端，运行简单静态服务器，例如 Python：

```bash
python3 -m http.server 8000
```

然后在浏览器打开 `http://localhost:8000`。

> **注意：** 一些现代浏览器会阻止读取本地数据文件（例如通过本地文件路径打开时，安全策略会拦截加载 `data/tools.json`）。如果直接打开时目录不显示数据，请用上面的静态服务器方式。

## 目录结构

项目主要文档与数据文件：

- `README.md` / `README.vi.md` / `README.zh-CN.md` — 项目概览（English / Tiếng Việt / 中文）、界面截图、本地运行说明和安全警告。
- `CHANGELOG.md` — 每次更新里程碑的变更历史与验证数据。
- `VERDICT.md` — 独立验证报告、390px 渲染测量与剩余事项。
- `CONTRIBUTING.md` — 规则、验证标准与贡献指南。
- `LICENSE` — 项目 MIT 许可证全文。
- `docs/` — 越南语指南与界面截图（`docs/demo/`）：
  - `docs/sideload-an-toan.md` — 安全侧载原则与方法。
  - `docs/an-toan-icloud.md` — 保护 Apple ID 与 iCloud 安全。
  - `docs/them-cong-cu.md` — 数据结构（schema）与新增工具规则。
- `data/tools.json` — 开源工具目录数据文件。

## 文档

- [iPhone 安全侧载](docs/sideload-an-toan.md)（越南语）
- [保护 Apple ID 与 iCloud 安全](docs/an-toan-icloud.md)（越南语）
- [向目录添加工具](docs/them-cong-cu.md)（越南语）
- [贡献指南](CONTRIBUTING.md)（越南语）

## 贡献

欢迎改进越南语文档，或添加许可证清晰的官方开源 iPhone 工具。提交变更前，请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 和 [docs/them-cong-cu.md](docs/them-cong-cu.md) 中的目录数据结构。

## 侧载安全警告

在 App Store 之外安装应用（侧载）时，请始终遵循以下基本安全原则：

- **只用自己的 Apple ID：** 用个人账号签名应用；绝不要在设备上登录陌生人的共享 Apple ID。
- **保护密码：** 只在官方签名工具应用或 Apple 官方渠道直接输入 Apple ID 密码；绝不要把密码或验证码发给任何人。
- **拒绝非官方来源：** 不使用共享企业证书，不安装破解/mod IPA，不从不明来源下载。
- **免费签名限制：** 使用免费 Apple ID 时，应用通常约 7 天需重新签名，设备上最多同时 3 个应用活跃（这些限制可能随 Apple 政策变化；请查官方文档）。
- **自负责任：** 安装前仔细核实每个工具的官方仓库与发布页。你对自己设备上的一切操作负责。

详细指南见 [docs/sideload-an-toan.md](docs/sideload-an-toan.md)（越南语）。

## 常见问题

- **Toolkit 会帮我装 App 吗？** 不会——它是查询目录 + 指南；你从每个工具的官方链接自行安装。
- **为什么很多条目 iPhone 11/iOS 写 "Chưa rõ"（未知）？** 因为原作者未公布官方来源；项目不猜测，每个有来源的条目都记录 URL + 检查日期。
- **侧载会失去保修/锁机吗？** 用自己的 Apple ID 签名是官方开发者路径；避免破解 IPA/共享证书。免费签名通常约 7 天重新签名、最多 3 个 App。
- **能离线用吗？** 能，PWA 目录已预缓存；工具下载链接仍需网络。
- **在真实 iPhone 上测过吗？** 尚未完整测试——只在 Chromium headless 390px 测量过；见本页末尾*数据与 PWA 状态*。

## 许可证

本项目以 **MIT** 许可证发布。详情见 [LICENSE](LICENSE)。

## 数据与 PWA 状态（2026-12-22 验证）

- 目录：**56 个工具 / 8 个分类**（`sideload`: 12、`emulator`: 10、`productivity`: 7、`media`: 6、`files`: 6、`customize`: 5、`safety`: 5、`developer`: 5），存于 `data/tools.json`，按 `data/schema.json`（Draft 2020-12）验证：**0 错误**，**56/56** `id` 与 `github_url` 唯一。
- 有官方来源的 `ios_min`：**47/56 条**（2026-12-22 复查全部 **9/9** 条 `null`；全部 **9/56 条保持 `null`**，因为它们是桌面/CLI 工具、网页应用、AltStore/SideStore 数据源或无官方 `ios_min` 的参考列表——不猜测）。
- 有官方来源的 `iphone11`，经仓库 README/Wiki/官方 iOS 文档与 Apple Support 验证（不从 `ios_min` 推断）：**7/56 条**（2026-12-22 复查全部 **52/52** 条 `null`，新增 **+3** 条有来源：`Provenance`、`UTM`、`WorkTweaks`，以及原有的 `PojavLauncher`、`Misaka`、`Amethyst (iOS)`、`TrollStore`；全部在 `source_note` 记录来源 URL + 检查日期）。**49/56 条保持 `null`**，界面标注 **Chưa rõ**（未知）——且整个目录**尚未在 Safari / 真实实体 iPhone 上测试**。
- 搜索、筛选、收藏与对比：越南语无声调搜索（`gia lap` 匹配 `giả lập` = **11/56**），`iOS của máy bạn`（你的 iOS）筛选（`#filter-ios`，保留 9 条 `ios_min` 未知并标注 `? iOS chưa xác minh`），`Chỉ hỗ trợ iPhone 11`（仅 iPhone 11）筛选（**7/56**），**收藏**存于 `localStorage` + **仅收藏**筛选，以及**最多 3 个工具并排对比**（8 组参数：分类、最低 iOS、iPhone 11、许可证、安装方式、风险、更新、链接），带**清除选择**按钮、对比栏与详情弹窗中的上限警告，以及清晰的越南语空状态。
- 无障碍（a11y）与键盘：统一 `aria-labelledby="modal-title"`，弹窗打开时背景以 `aria-hidden="true"` + `inert` 锁定，`#modal-body` 支持键盘滚动（`tabindex="0"`），关闭弹窗或在收藏筛选内取消收藏时安全恢复焦点；对比表带 `<caption>` + **24/24** 个 `<td>` 单元格的 `id`/`headers`，删除标签/列/清除选择时合理保持焦点；`aria-live` 区域与 56 卡片网格及交互按钮栏分离；**6/6** 个 iOS 快捷选择按钮同步 `aria-pressed`，`:focus-visible` 轮廓更清晰。
- 在 **Chromium 140.0.7339.16** headless 上的 390px 渲染测试（视口 `390×844` DPR 2）：
  - 默认状态：`scrollWidth = 390px`，**0 个横向溢出元素**，**248/248** 触摸目标 `>= 44px`，**7/7** 输入/选择框字号 `16px`（高 `48px`，避免 iOS 自动缩放），**0 控制台错误**，**0 外部网络请求 / CDN**。
  - 3 工具并排对比状态（`390×844`）：`scrollWidth = 390px`，**0 个横向溢出元素**，**260/260** 触摸目标 `>= 44px`，**0 控制台错误**。
  - **测试限制：** 仅在 Chromium 140 headless（Linux）测试，**尚未在 Safari 或真实实体 iPhone 上测试**（包括 PWA"添加到主屏幕"安装与 iPhone 11 实机检查）。
- 性能与离线（PWA）：使用 `Intl.Collator('vi')` 在数据加载时预计算 3 种排序，56 张工具卡片预先挂载、筛选时只切换 `hidden`（仅在排序类型变化时重排 DOM），切换对比时局部更新卡片按钮。在 Chromium 140 `390×844` DPR 2 上实测前后对比（同步 JS + 布局）：筛选 `56 ↔ 11` 从 `71.39ms` → **`33.38ms`**（**-53.2%**），切换 iOS 筛选从 `130.67ms` → **`31.23ms`**（**-76.1%**），切换排序从 `150.77ms` → **`85.65ms`**（**-43.2%**），切换对比从 `12.55ms` → **`4.48ms`**（**-64.3%**）。Service Worker 升级至缓存 `v5`（`iphone-toolkit-static-v5` / `iphone-toolkit-data-v5`），预缓存全部 **13/13** 静态资源 + `data/tools.json`；已验证离线重载显示全部 **56/56** 工具，**0 控制台错误**，**0 CDN/外部请求**。
- 2026-12-22 链接检查：GitHub `HEAD` **56/56 返回 200**；**5/5** 个新增来源 URL 返回 `200`。
- 由原始 SVG 生成的 PWA PNG 图标：`icons/icon-192.png`（192×192）、`icons/icon-512.png`（512×512）、`icons/icon-maskable-512.png`（512×512 maskable）、`icons/apple-touch-icon.png`（180×180）；manifest + service worker（缓存 `v5`）与这些文件一致，完全离线运行、无 CDN。
- 仅列官方工具/路径：无破解 IPA、无共享 ESign 证书、无 hack 脚本/key。`AltLoad` 为 source-available（非开源）；`Impactor` 与 `PojavLauncher` 已归档且数据中有警告（已添加后继项目 `Amethyst (iOS)`）。
