# 痛苦按钮小程序 - 配置指南

## 项目概述
这是一个基于微信小程序 + 云开发的"痛苦按钮"应用，灵感来自 Ray Dalio 的《原则》：**Pain + Reflection = Progress**。

## 核心功能
1. **用户授权登录** - 获取微信头像和昵称，存储到云数据库
2. **痛苦记录** - 快速记录情绪和事件描述
3. **反思与改进** - 通过引导问题深入思考，制定改进计划
4. **历史记录** - 查看所有痛苦记录和反思进度

## 项目结构
```
miniprogram/
├── app.js                 # 应用入口，云开发初始化
├── app.json              # 应用配置，tabBar 设置
├── app.wxss              # 全局样式
├── pages/
│   ├── home/             # 首页（欢迎和授权）
│   ├── pain-button/      # 痛苦按钮页面（中间 tab）
│   ├── profile/          # 个人资料页面
│   └── reflection/       # 反思页面
└── images/               # 图标和图片资源

cloudfunctions/
├── login/                # 云函数：获取 openid
└── quickstartFunctions/  # 示例云函数
```

## 配置步骤

### 1. 创建云环境
- 在微信开发者工具中点击"云开发"按钮
- 创建一个新的云环境（例如：cloud1）
- 记下环境 ID

### 2. 更新环境 ID
编辑 `miniprogram/app.js`，将以下行替换为你的环境 ID：
```javascript
env: "cloud1-7gx0bnf0e1234567", // 替换为你的环境 ID
```

### 3. 创建云数据库集合
在云开发控制台中创建以下两个集合：

#### users 集合
```
字段说明：
- openid (String) - 用户唯一标识
- nickName (String) - 微信昵称
- avatarUrl (String) - 微信头像 URL
- createTime (Date) - 创建时间
```

#### pains 集合
```
字段说明：
- openid (String) - 用户唯一标识
- emotion (String) - 情绪类型（angry, disappointed, frustrated, anxious, sad, confused）
- description (String) - 事件描述
- timestamp (Date) - 记录时间
- laterReflection (String) - 反思内容（JSON 字符串）
- reflectionQuestions (Object) - 反思问题对象
  - why (String) - 为什么痛苦
  - root (String) - 根因分析
  - avoid (String) - 预防措施
  - action (String) - 行动计划
- reflectionTime (Date) - 反思时间
```

### 4. 部署云函数
- 在微信开发者工具中右键点击 `cloudfunctions/login` 文件夹
- 选择"上传并部署：云端安装依赖"
- 等待部署完成

### 5. 配置数据库权限
在云开发控制台中，为 `users` 和 `pains` 集合配置权限：
```
创建者可读写：
{
  "read": true,
  "write": true
}
```

## 使用流程

### 首次使用
1. 打开小程序，进入首页
2. 点击"授权登录"按钮
3. 授权获取微信头像和昵称
4. 自动跳转到痛苦按钮页面

### 记录痛苦
1. 点击中间的大红色按钮（⚡）
2. 选择情绪类型
3. 输入事件描述
4. 点击"保存记录"

### 反思与改进
1. 进入"我的"页面
2. 点击某条痛苦记录
3. 回答四个反思问题
4. 点击"保存反思"

## 数据库权限配置示例

### users 集合权限
```json
{
  "read": "doc.openid == auth.openid",
  "write": "doc.openid == auth.openid"
}
```

### pains 集合权限
```json
{
  "read": "doc.openid == auth.openid",
  "write": "doc.openid == auth.openid"
}
```

## 常见问题

### Q: 如何修改中间按钮的图标？
A: 编辑 `miniprogram/pages/pain-button/index.wxml`，修改 `.pain-icon` 中的 emoji 或替换为图片。

### Q: 如何修改应用的颜色主题？
A: 编辑各页面的 `.wxss` 文件，主要颜色变量：
- 背景色：`#1a1a1a`
- 强调色：`#ff6b6b`
- 次要背景：`#2a2a2a`

### Q: 云函数部署失败怎么办？
A: 
1. 确保已安装 Node.js 和 npm
2. 在 `cloudfunctions/login` 目录中运行 `npm install`
3. 重新上传并部署

### Q: 如何导出用户数据？
A: 在云开发控制台中，选择相应的集合，点击"导出"按钮。

## 技术栈
- 微信小程序原生框架
- JavaScript ES6+
- 微信云开发（wx.cloud）
- 云数据库
- 云函数

## 许可证
MIT
