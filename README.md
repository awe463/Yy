# 运动会 + 五四青年节 AR 体验 Demo

项目包含：
- [index.html](index.html) — 主演示页面（A-Frame + AR.js）
- [app.js](app.js) — 页面逻辑，负责插入 A-Frame 场景并控制启动/停止
- [style.css](style.css) — 样式
- [marker.html](marker.html) — 可打印的识别图展示页与二维码生成器（我已添加）

运行与演示步骤（Windows）

1. 在项目目录（即包含 `index.html` 的目录）打开命令行：

```powershell
cd "d:\三创赛"
python -m http.server 8000
```

2. 在手机和电脑处于同一局域网下，查看电脑的局域网 IP（Windows 下运行 `ipconfig`，找到无线或有线网卡的 IPv4 地址，例如 `192.168.1.100`）。

3. 在浏览器访问 `http://<你的IP>:8000/index.html`（例如 `http://192.168.1.100:8000/index.html`）。

4. 打开 `marker.html`（例如 `http://192.168.1.100:8000/marker.html`），在输入框中填入手机可访问的 `index.html` URL，点击“生成二维码”，用手机扫码访问页面以便手机直接打开演示。

5. 打印 `marker.html` 页面中显示的 HIRO Marker（或在另一屏幕上显示），打开手机上的 `index.html`（允许摄像头权限），然后点击页面上的“启动AR体验”，将摄像头对准 HIRO marker 即可看到 3D 模型。

每个文件的作用与说明

- `index.html`：主页面。包含样式与对 A-Frame、AR.js 的引用，并在底部引入 `app.js`。页面内有 UI（启动/停止按钮、AR 占位区、模型预览等）。

- `app.js`：页面加载后控制逻辑：
  - 监听“启动/停止”按钮，切换占位符与 AR 场景显示。
  - 初次启动时向 `#arScene` 插入 A-Frame 场景字符串（包含两个 `a-marker`：一个 `preset="hiro"`，一个 pattern 指向 kanji patt），并添加简易的方块/平面模型与文本作为演示。 
  - 提供页面通知（`showNotification`）与模型预览点击提示。

- `style.css`：页面样式与响应式布局。

- `marker.html`：用于打印识别图与生成手机可扫描二维码；二维码由页面使用 `qrcodejs` 动态生成并可下载。

注意事项

- AR.js 的 `preset="hiro"` 需要标准 HIRO 图样（`marker.html` 中已显示在线 HIRO 图）。如果要使用自定义图片识别（Image Tracking），需要使用 AR.js 的 NFT 功能并生成相应的 descriptor 文件（本 demo 使用简单的 marker 识别以便快速演示）。

- 如果手机访问 `index.html` 无法启用摄像头，检查：
  - 是否使用 HTTPS（某些浏览器仅在 HTTPS 或 localhost 上允许摄像头）。通过局域网 IP + http 有时会受限，建议手机使用 Chrome/Firefox 并允许摄像头权限。另一种选择是在本地电脑上用手机浏览器访问直接打开，或使用 ngrok 暴露 HTTPS（可选）。

音效说明：页面会优先尝试加载本地 `cheer.mp3`，若不存在将回退到维基共享的鼓掌音频（`Applause.ogg`）。你可以替换或添加自己的 `cheer.mp3` 到项目根目录以获得更合适的音效。

快速检查示例

1. 启动服务器：
```powershell
python -m http.server 8000
```
2. 打开 `marker.html`，生成二维码并手机扫码打开 `index.html`。
3. 在 `index.html` 点击“启动AR体验”，将摄像头对准 HIRO 标记。

祝你比赛顺利！如需我把 HIRO 的 marker 图和 pattern 文件也保存为本地文件供离线打印，我可以继续把它们加入仓库。 
