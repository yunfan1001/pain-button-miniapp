# 痛苦按钮小程序 - 完整配置指南

## 📱 项目简介
**痛苦按钮**是一个基于微信小程序 + 云开发的心理成长工具，灵感来自 Ray Dalio 的《原则》：
> **Pain + Reflection = Progress**（痛苦 + 反思 = 进步）

核心理念：当你感受到痛苦时，快速记录下来，然后通过结构化的反思问题深入分析，最后制定改进计划。

## 🎯 核心功能

### 1. 用户授权与登录
- 使用 `<button open-type="getUserProfile">` 获取微信头像和昵称
- 自动保存用户信息到云数据库（users 集合）
- 使用 openid 作为唯一标识

### 2. 痛苦记录
- 中间 tab 页面，只显示大图标（⚡）
- 点击后弹出表单
- 选择情绪类型：愤怒、失望、挫败、焦虑、悲伤、困惑
- 输入事件描述
- 自动记录时间戳

### 3. 反思与改进
- 四个引导问题：
  1. 这件事为什么让你痛苦？
  2. 根因是什么？
  3. 你能做什么避免重复？
  4. 你的行动计划是什么？
- 保存反思内容到数据库

### 4. 历史记录与统计
- 查看所有痛苦记录
- 显示反思状态
- 快速访问反思页面

## 📁 项目结构

```
.
├── miniprogram/                    # 小程序源代码
│   ├── app.js                      # 应用入口，云开发初始化
│   ├── app.json                    # 应用配置（tabBar、页面等）
│   ├── app.wxss                    # 全局样式
│   ├── SETUP.md                    # 配置指南
│   ├── pages/
│   │   ├── home/                   # 首页（欢迎和授权）
│   │   │   ├── index.js
│   │   │   ├── index.json
│   │   │   ├── index.wxml
│   │   │   └── index.wxss
│   │   ├── pain-button/            # 痛苦按钮页面（中间 tab）
│   │   │   ├── index.js
│   │   │   ├── index.json
│   │   │   ├── index.wxml
│   │   │   └── index.wxss
│   │   ├── profile/                # 个人资料页面
│   │   │   ├── index.js
│   │   │   ├── index.json
│   │   │   ├── index.wxml
│   │   │   └── index.wxss
│   │   └── reflection/             # 反思页面
│   │       ├── index.js
│   │       ├── index.json
│   │       ├── index.wxml
│   │       └── index.wxss
│   ├── images/                     # 图标和图片资源
│   │   └── icons/                  # 标签栏图标
│   └── envList.js                  # 环境列表配置
├── cloudfunctions/                 # 云函数
│   ├── login/                      # 获取 openid 的云函数
│   │   ├── index.js
│   │   ├── package.json
│   │   └── config.json
│   └── quickstartFunctions/        # 示例云函数
├── project.config.json             # 项目配置
├── project.private.config.json     # 私有配置
└── PROJECT_SETUP.md                # 本文件
```

## 🚀 快速开始

### 前置要求
- 微信开发者工具（最新版本）
- 微信小程序账号
- 已开通云开发功能

### 步骤 1：创建云环境

1. 打开微信开发者工具
2. 打开本项目
3. 点击顶部工具栏的"云开发"按钮
4. 点击"开通"创建新环境
5. 环境名称可以是：`pain-button-dev`
6. 记下环境 ID（格式：`cloud1-xxxxxxxx`）

### 步骤 2：更新环境 ID

编辑 `miniprogram/app.js`，找到以下行：
```javascript
env: "cloud1-7gx0bnf0e1234567", // 请替换为你的云环境 ID
```

替换为你的实际环境 ID。

### 步骤 3：创建云数据库集合

在云开发控制台中创建两个集合：

#### 3.1 创建 `users` 集合
- 集合名称：`users`
- 权限设置：
  ```json
  {
    "read": "doc.openid == auth.openid",
    "write": "doc.openid == auth.openid"
  }
  ```

#### 3.2 创建 `pains` 集合
- 集合名称：`pains`
- 权限设置：
  ```json
  {
    "read": "doc.openid == auth.openid",
    "write": "doc.openid == auth.openid"
  }
  ```

### 步骤 4：部署云函数

1. 在微信开发者工具中，右键点击 `cloudfunctions/login` 文件夹
2. 选择"上传并部署：云端安装依赖"
3. 等待部署完成（通常需要 1-2 分钟）

### 步骤 5：编译和测试

1. 点击微信开发者工具的"编译"按钮
2. 在模拟器中测试应用
3. 首先会进入首页，点击"授权登录"
4. 授权后自动跳转到痛苦按钮页面

## 📊 数据库设计

### users 集合
```javascript
{
  _id: "自动生成",
  openid: "用户唯一标识",
  nickName: "微信昵称",
  avatarUrl: "微信头像 URL",
  createTime: "创建时间戳"
}
```

### pains 集合
```javascript
{
  _id: "自动生成",
  openid: "用户唯一标识",
  emotion: "angry|disappointed|frustrated|anxious|sad|confused",
  description: "事件描述文本",
  timestamp: "记录时间戳",
  laterReflection: "反思内容（JSON 字符串）",
  reflectionQuestions: {
    why: "为什么痛苦",
    root: "根因分析",
    avoid: "预防措施",
    action: "行动计划"
  },
  reflectionTime: "反思时间戳"
}
```

## 🎨 UI 设计

### 色彩方案
- **背景色**：`#1a1a1a`（深黑）
- **次要背景**：`#2a2a2a`（深灰）
- **强调色**：`#ff6b6b`（红色）
- **文字色**：`#ffffff`（白色）
- **辅助文字**：`#999999`（灰色）

### 页面布局

#### 首页（home）
- 欢迎语和原则名言
- 授权登录按钮
- 使用说明

#### 痛苦按钮页（pain-button）
- 中间大图标（⚡）
- 点击后弹出表单
- 情绪选择（6 种）
- 描述输入框

#### 个人资料页（profile）
- 用户头像和昵称
- 痛苦记录列表
- 反思状态指示
- 退出登录按钮

#### 反思页（reflection）
- 原始记录展示
- 四个反思问题
- 保存按钮

## 🔧 常见配置问题

### Q: 云函数部署失败
**A:** 
1. 确保已安装 Node.js 和 npm
2. 在 `cloudfunctions/login` 目录运行 `npm install`
3. 检查网络连接
4. 重新上传并部署

### Q: 数据库权限错误
**A:** 
1. 检查权限规则是否正确
2. 确保使用了 `auth.openid` 进行身份验证
3. 在云开发控制台中测试权限规则

### Q: 授权按钮不工作
**A:** 
1. 确保使用了 `open-type="getUserProfile"`
2. 检查是否在真机或开发者工具中测试
3. 确保小程序账号已认证

### Q: 如何修改中间按钮的图标
**A:** 编辑 `miniprogram/pages/pain-button/index.wxml`，修改 `.pain-icon` 中的 emoji：
```wxml
<text class="pain-icon">⚡</text>  <!-- 修改这里 -->
```

可选的图标：
- `⚡` - 闪电
- `💔` - 破碎的心
- `😢` - 哭脸
- `🔥` - 火焰
- `⚠️` - 警告

### Q: 如何自定义情绪类型
**A:** 编辑 `miniprogram/pages/pain-button/index.js`，修改 `emotions` 数组：
```javascript
emotions: [
  { id: 'angry', label: '愤怒', icon: '😠' },
  // 添加更多情绪类型...
]
```

## 📱 测试清单

- [ ] 首页授权登录功能
- [ ] 用户信息保存到数据库
- [ ] 痛苦按钮点击弹出表单
- [ ] 情绪选择功能
- [ ] 描述输入和字数限制
- [ ] 记录保存到数据库
- [ ] 个人资料页显示记录列表
- [ ] 点击记录进入反思页面
- [ ] 反思问题输入和保存
- [ ] 反思状态更新
- [ ] 退出登录功能
- [ ] 真机测试（iOS 和 Android）

## 🔐 安全建议

1. **数据库权限**：始终使用 `auth.openid` 限制用户只能访问自己的数据
2. **云函数验证**：在云函数中验证用户身份
3. **敏感信息**：不要在客户端存储敏感信息
4. **HTTPS**：所有网络请求都使用 HTTPS

## 📚 相关资源

- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [云开发文档](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)
- [Ray Dalio 的《原则》](https://www.principles.com/)

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**最后更新**：2024 年
**版本**：1.0.0
