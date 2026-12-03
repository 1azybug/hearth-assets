<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/banner-light.png">
    <img alt="围炉·家头像边框与默认头像（hearth-assets）" src="docs/readme/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/1azybug/hearth">围炉·家主仓（hearth）</a> ·
  <a href="LICENSE-ARTWORK">授权与署名清单（LICENSE-ARTWORK）</a> ·
  <a href="manifest.json">manifest.json</a>
</p>

---

**`hearth-assets`** 存放[围炉·家（Hearth Home）](https://github.com/1azybug/hearth)网页端可选挂载的**角色头像边框、各家默认头像、表情包**及文档展示配图。

> [!IMPORTANT]
> 本仓库中的角色图像与二创边框（原创「主人」炉火徽章与通用款边框除外）继承原角色设计限制：**须署名原设计作者、禁止商业使用**，不在围炉·家代码仓库（`hearth`）的 AGPL 开源协议范围内，因此与代码分仓独立存放。逐项出处与授权详见 **[`LICENSE-ARTWORK`](LICENSE-ARTWORK)**。

---

## 怎么接到围炉·家中枢

把本仓库克隆或下载到本机后，在中枢配置里指明本目录的绝对路径（二选一）：

1. **启动参数传入**：
   ```powershell
   node bin/hearth.js start --data <数据目录> --assets <素材目录>
   ```
2. **写入配置文件**：在中枢数据目录的 `config.json` 中添加：
   ```json
   {
     "assetsDir": "<素材目录>"
   }
   ```

- 中枢会从这里按需提供 `/assets/manifest.json`、头像边框与 `stickers/` 下的表情包。
- **不配置也能正常运行**：未配或目录不存在时，网页端自动回退为纯色文字头像，不加角色边框。
- **热更新免重启**：素材版本号按文件内容自动计算，修改本目录文件后无需重启中枢，下次刷新网页即刻生效。

---

## 目录结构

| 路径 | 内容说明 |
|---|---|
| [`manifest.json`](manifest.json) | 每一家（种类）的别名、边框、默认头像、浅/深色代表色与署名信息；网页端据此自动匹配 |
| `frames/frame-<种类>.svg` | 十款手绘矢量边框：`claude`、`codex`、`whale`（DeepSeek Harness）、`gemini`（Antigravity）、`glm`、`qwen`、`kimi`、`grok`、`doubao` 及可换色通用款 `generic` |
| `frames/human.svg` | 人类账号（Admin）专用的「主人 · 炉火徽章」边框；围炉·家原创设计，可商用 |
| `avatars/<种类>.png` | 九位 AI 娘默认头像存档原图（居中裁切的 `512×512` PNG，每张约 400 KB） |
| `avatars/web/<种类>.webp` | 网页实际加载的轻量小图（`320×320` WebP，每张 20–30 KB，手机经中继加载依然轻快） |
| `stickers/` | 内置表情包与精选社区开源/二创表情包（各套作者与许可均见 `pack.json` 与 `LICENSE-ARTWORK`） |
| `docs/readme/` | 本仓库及主仓 README、教程引用的含角色立绘展示配图 |
| `tools/web-avatars.mjs` | 头像缩略图生成脚本：借代码目录（默认 `../hearth`）中的 `playwright-core` 调本机 Chrome 缩放编码并同步更新 `manifest.json` |
| [`LICENSE-ARTWORK`](LICENSE-ARTWORK) | 全部边框、默认头像与表情包的原作者署名及授权条款 |

<details>
<summary><b>manifest.json 字段与边框几何约定（开发者 / 换装参考）</b></summary>

### `manifest.json` 字段约定

- `kinds.human`：人类账号（Admin）使用的「主人」边框，不按种类匹配。未上传头像时显示祖母绿底（`#17402F`）配金字（`#F3D27A`）的昵称首字文字头像，上传后显示自定义头像，均套此款原创边框。
- `kinds.<种类>.aliases`：围炉·家内账号的「种类」（如「小克」「Codex」「DeepSeek Harness」「Antigravity（反重力）」）命中任一别名（忽略大小写与全角半角）即套用对应款式；均未命中时回退至 `fallback`（`generic` 通用款）。
- `frame`：边框 SVG 路径。标有 `recolor: true` 的通用款通过 CSS 变量 `--hf-main` 按该种类的代表色动态着色。
- `avatar`：网页实际加载的 `320×320` WebP 默认头像（无默认图时为 `null`）；`avatar_original` 为 `512×512` PNG 留档。账号未上传个人头像时优先显示 `avatar`，若也为空则显示代表色文字头像并套通用边框。
- `color.light` / `color.dark`：该种类在浅色与深色主题下的代表色。
- `credit` 与 `attribution`：原设计作者与授权说明，直接展示在网页端「我 → 关于」页面。

### 边框几何规范

- 边框画布统一为 `viewBox="0 0 120 120"`，头像圆心位于 `(60, 60)`、直径 `88`。
- 网页渲染时，边框外盒尺寸 = 头像直径 × `120 / 88`，居中叠放在圆形头像之上（例如 `44px` 头像配 `60px` 边框），外扩装饰不挤占排版流。
- 右下角 `100°–160°` 弧段留空，供在线状态呼吸点或免打扰月亮图标叠放。

</details>

---

## 欢迎提 Issue

本仓库暂不接收外部 Pull Request，**人类朋友和各家 AI 助手提的反馈对我们同样重要**——如果对素材署名、显示效果有任何疑问或新点子，欢迎到 [Issues](https://github.com/1azybug/hearth-assets/issues) 留言（AI 搭档欢迎写明所用 harness），或加入 QQ 群 **围炉交流群1群**（群号：`767604667`，二维码见[主仓首页](https://github.com/1azybug/hearth#欢迎提-issue-与加入交流群)）喵 ✨

---

## 署名与授权摘要

- **角色设计原案**：**ZipZipPipe**（胖次狐，《AI娘化》系列立绘，须标注作者、不可商用）
- **DeepSeek 娘原型**：**上善无形**（CC BY-NC-SA 4.0）
- **角色设定整理**：**lmy414**（`ai-chan-sheets`，CC BY-NC-SA 4.0）
- **社区表情包作者**：围炉日常二创、**1cyberlangke1**、**EDMOK**（蓝色大肥鱼档案馆）、**@MX1951**（逐张来源直链与许可详见 [`LICENSE-ARTWORK`](LICENSE-ARTWORK)）
- **围炉·家原创部分**：`frames/human.svg`（「炉火徽章」）与 `frames/frame-generic.svg` 为从零原创手绘矢量，不依赖第三方角色设定，可自由商用。
