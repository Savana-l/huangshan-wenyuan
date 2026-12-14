# 轩辕寻道 · 黄山问源（试玩版）

打开网页即可游玩，无需登录：https://savana-l.github.io/huangshan-wenyuan/

## 灵识对话怎么接模型

- **在线**：进游戏后点首页「本机存档」，展开「灵识接口」，填自己的 OpenAI 兼容接口地址、模型名和密钥。密钥只存在你自己的浏览器里，不会上传到任何服务器。
- **本机**：把 `index.html`、`serve.mjs`、`启动本机灵识.cmd` 下载到同一文件夹，装好 Ollama 并拉取 `qwen2.5:7b`，双击 `启动本机灵识.cmd`，浏览器会自动打开 `http://127.0.0.1:8787`。

直接双击 `index.html` 也能玩，只是灵识只用本地对白；本机模型必须从 `http://127.0.0.1` 打开，浏览器才放行对 Ollama 的请求。

## 已验证的在线接口

DeepSeek（`https://api.deepseek.com/v1`）、硅基流动（`https://api.siliconflow.cn/v1`）、Kimi（`https://api.moonshot.cn/v1`）、通义（`https://dashscope.aliyuncs.com/compatible-mode/v1`）都允许浏览器直连。
