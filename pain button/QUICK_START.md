# 痛苦按钮 - 快速开始（5 分钟）

## ⚡ 最快配置步骤

### 1️⃣ 创建云环境（1 分钟）
```
微信开发者工具 → 云开发 → 开通 → 创建环境
记下环境 ID（如：cloud1-abc123）
```

### 2️⃣ 更新环境 ID（30 秒）
编辑 `miniprogram/app.js` 第 3 行：
```javascript
env: "你的环境ID", // 替换这里
```

### 3️⃣ 创建数据库集合（2 分钟）
在云开发控制台创建两个集合：
- `users` - 存储用户信息
- `pains` - 存储痛苦记录

权限都设置为：
```json
{
  "read": "doc.openid == auth.openid",
  "write": "doc.openid == auth.openid"
}
```

### 4️⃣ 部署云函数（1 分钟）
```
右键 cloudfunctions/login → 上传并部署：云端安装依赖
```

### 5️⃣ 编译测试（30 秒）
```
微信开发者工具 → 编译 → 在模拟器中测试
```

## 🎯 核心文件速查

| 文件 | 用途 |
|------|------|
| `miniprogram/app.js` | 云环境初始化 |
| `miniprogram/app.json` | tabBar 配置 |
| `miniprogram/pages/home/` | 首页（授权） |
| `miniprogram/pages/pain-button/` | 痛苦按钮页 |
| `miniprogram/pages/profile/` | 个人资料页 |
| `miniprogram/pages/reflection/` | 反思页面 |
| `cloudfunctions/login/` | 获取 openid 的云函数 |

## 🔧 常见问题速解

**Q: 云函数部署失败？**
```bash
cd cloudfunctions/login
npm install
# 重新上传并部署
```

**Q: 授权按钮不工作？**
- 检查 `open-type="getUserProfile"`
- 在真机或开发者工具中测试

**Q: 数据库权限错误？**
- 确保权限规则中有 `auth.openid`
- 在云开发控制台测试权限

**Q: 如何修改中间按钮图标？**
编辑 `miniprogram/pages/pain-button/index.wxml`：
```wxml
<text class="pain-icon">⚡</text>  <!-- 改这里 -->
```

## 📊 数据库字段速查

### users 集合
```
openid, nickName, avatarUrl, createTime
```

### pains 集合
```
openid, emotion, description, timestamp,
laterReflection, reflectionQuestions, reflectionTime
```

## 🎨 快速自定义

### 修改颜色主题
编辑各 `.wxss` 文件中的颜色值：
- 背景：`#1a1a1a`
- 强调：`#ff6b6b`
- 次要背景：`#2a2a2a`

### 修改情绪类型
编辑 `miniprogram/pages/pain-button/index.js`：
```javascript
emotions: [
  { id: 'angry', label: '愤怒', icon: '😠' },
  // 添加更多...
]
```

## ✅ 测试清单

- [ ] 首页授权登录
- [ ] 痛苦按钮弹出表单
- [ ] 记录保存到数据库
- [ ] 个人资料页显示记录
- [ ] 反思页面保存成功
- [ ] 真机测试

## 📞 需要帮助？

详见 `PROJECT_SETUP.md` 获取完整配置指南。

---

**提示**：首次运行时会进入首页，点击"授权登录"后自动跳转到痛苦按钮页面。
