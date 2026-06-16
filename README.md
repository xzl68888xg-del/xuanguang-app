# XuanGuang - 加密自焚终端

🔐 一个基于 Electron 的端到端加密通讯应用，所有消息支持阅后即焚。

## 🌟 核心特性

- **🛡️ 防截屏保护** - Windows 上截屏变黑，macOS 上隐匿窗口
- **🔒 AES-GCM 加密** - 每条消息使用独立密钥进行认证加密
- **🔥 阅后即焚** - 支持 10/30/60 秒自动销毁
- **📝 内存无痕** - 加密→解密→渲染→销毁，全程内存操作
- **⌨️ 快捷发送** - 支持 Ctrl + Enter 快速发送

## 📦 安装

```bash
# 安装依赖
npm install

# 启动应用
npm start

# 打包构建
npm run build
```

## 🏗️ 项目结构

```
xuanguang-app/
├── package.json        # 项目配置
├── main.js            # Electron 主进程
├── index.html         # 前端 HTML
├── style.css          # 样式表
├── initCrypto.js      # Web Crypto API 加密引擎
├── burn.js            # 消息发送和自焚逻辑
└── LICENSE            # MIT 许可证
```

## 🔧 技术栈

- **Electron** - 跨平台桌面应用框架
- **Web Crypto API** - 原生浏览器加密
- **CSS3** - 现代化深色主题 UI

## 🛡️ 安全特性

### 端到端加密
```
用户输入 → 生成一次性密钥 → AES-GCM 加密
→ 内存解密渲染 → 自动倒计时 → 消散动画 → 内存清空
```

### 防止数据泄露
- 每条消息独立密钥
- 加密后的密文不存储
- 自动后彻底从 DOM 和内存删除
- XSS 防护（HTML 转义）

## ⚡ 快速开始

1. 启动应用
2. 在输入框输入消息
3. 选择自焚倒计时时长（10/30/60 秒）
4. 按 Enter 或点击「发送」
5. 消息会自动倒计时并消散

## 💻 使用示例

```javascript
// 加密消息
const key = await CryptoEngine.generateKey();
const { encrypted, iv } = await CryptoEngine.encryptMessage("秘密", key);

// 解密消息
const plaintext = await CryptoEngine.decryptMessage(encrypted, key, iv);
```

## ⚠️ 免责声明

本软件用于加密通讯演示目的。用户应自行评估安全风险。

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE)

---

**开发者**: XuanGuang Contributors  
**版本**: 1.0.0  
**最后更新**: 2026
