# 痛苦按钮小程序 🔴

> **Pain + Reflection = Progress**  
> 灵感来自 Ray Dalio 的《原则》

一个基于微信小程序 + 云开发的心理成长工具，帮助你记录痛苦、反思根因、制定改进计划。

## 🎯 核心理念

当你感受到痛苦时，这不是坏事——这是成长的信号。通过快速记录、深入反思和系统改进，你可以将痛苦转化为进步。

## ✨ 主要功能

### 1. 快速记录
- 一键记录痛苦时刻
- 6 种情绪类型选择
- 详细事件描述
- 自动时间戳

### 2. 深入反思
- 4 个引导问题
- 根因分析
- 预防措施
- 行动计划

### 3. 历史追踪
- 所有记录一览
- 反思进度显示
- 个人统计

### 4. 用户管理
- 微信授权登录
- 个人资料展示
- 数据隐私保护

## 🚀 快速开始

### 最快 5 分钟配置

```bash
# 1. 创建云环境
# 微信开发者工具 → 云开发 → 开通

# 2. 更新环境 ID
# 编辑 miniprogram/app.js 第 3 行

# 3. 创建数据库集合
# 云开发控制台 → 数据库 → 创建 users 和 pains 集合

# 4. 部署云函数
# 右键 cloudfunctions/login → 上传并部署

# 5. 编译测试
# 微信开发者工具 → 编译
```

详见 [QUICK_START.md](./QUICK_START.md)

## 📁 项目结构

```
.
├── miniprogram/                    # 小程序源代码
│   ├── pages/
│   │   ├── home/                   # 首页（欢迎和授权）
│   │   ├── pain-button/            # 痛苦按钮页（中间 tab）
│   │   ├── profile/                # 个人资料页
│   │   └── reflection/             # 反思页面
│   ├── app.js                      # 应用入口
│   ├── app.json                    # 应用配置
│   └── app.wxss                    # 全局样式
├── cloudfunctions/
│   └── login/                      # 获取 openid 的云函数
├── PROJECT_SETUP.md                # 完整配置指南
├── QUICK_START.md                  # 快速开始指南
├── IMPLEMENTATION_SUMMARY.md       # 实现总结
└── DEPLOYMENT_CHECKLIST.md         # 部署检查清单
```

## 📱 页面导航

```
首页 (home)
  ↓ [授权登录]
痛苦按钮 (pain-button) ← 默认进入
  ↓ [点击按钮]
  ↓ [填写表单]
个人资料 (profile)
  ↓ [点击记录]
反思页面 (reflection)
  ↓ [填写反思]
```

## 🎨 设计特点

- **暗黑色调**：护眼设计，专注反思
- **简洁界面**：最小化干扰，强调核心功能
- **红色强调**：突出痛苦按钮，视觉焦点清晰
- **流畅交互**：动画和过渡增强体验

## 🔧 技术栈

- **框架**：微信小程序原生框架
- **语言**：JavaScript ES6+
- **后端**：微信云开发
- **数据库**：云数据库（MongoDB）
- **云函数**：Node.js

## 📊 数据库设计

### users 集合
```javascript
{
  openid: String,        // 用户唯一标识
  nickName: String,      // 微信昵称
  avatarUrl: String,     // 微信头像
  createTime: Date       // 创建时间
}
```

### pains 集合
```javascript
{
  openid: String,        // 用户唯一标识
  emotion: String,       // 情绪类型
  description: String,   // 事件描述
  timestamp: Date,       // 记录时间
  reflectionQuestions: {
    why: String,         // 为什么痛苦
    root: String,        // 根因分析
    avoid: String,       // 预防措施
    action: String       // 行动计划
  },
  reflectionTime: Date   // 反思时间
}
```

## 🔐 安全特性

- ✅ 用户数据隔离（基于 openid）
- ✅ 数据库权限控制
- ✅ 云函数身份验证
- ✅ HTTPS 加密传输

## 📚 文档

| 文档 | 说明 |
|------|------|
| [QUICK_START.md](./QUICK_START.md) | 5 分钟快速开始 |
| [PROJECT_SETUP.md](./PROJECT_SETUP.md) | 完整配置指南 |
| [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) | 实现细节总结 |
| [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) | 部署检查清单 |
| [miniprogram/SETUP.md](./miniprogram/SETUP.md) | 小程序配置说明 |

## 🎓 学习资源

- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [云开发官方文档](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)
- [Ray Dalio 的《原则》](https://www.principles.com/)

## 🐛 常见问题

### Q: 云函数部署失败？
**A:** 确保已安装 Node.js，在 `cloudfunctions/login` 目录运行 `npm install`，然后重新部署。

### Q: 授权按钮不工作？
**A:** 检查是否使用了 `open-type="getUserProfile"`，在真机或开发者工具中测试。

### Q: 数据库权限错误？
**A:** 确保权限规则中有 `auth.openid`，在云开发控制台测试权限。

### Q: 如何修改中间按钮图标？
**A:** 编辑 `miniprogram/pages/pain-button/index.wxml`，修改 `.pain-icon` 中的 emoji。

更多问题见 [PROJECT_SETUP.md](./PROJECT_SETUP.md)

## 🚀 下一步

### 可选功能扩展
- [ ] 数据统计和图表
- [ ] 社交分享功能
- [ ] AI 智能建议
- [ ] 数据导出功能
- [ ] 定期提醒功能

## 📞 支持

遇到问题？

1. 查看 [QUICK_START.md](./QUICK_START.md) 快速解决
2. 查看 [PROJECT_SETUP.md](./PROJECT_SETUP.md) 完整指南
3. 检查 [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) 部署清单

## 📄 许可证

MIT License

## 🙏 致谢

- 灵感来自 Ray Dalio 的《原则》
- 感谢微信云开发团队
- 感谢所有使用者的反馈

---

## 📈 项目状态

- ✅ 核心功能完成
- ✅ 云开发集成完成
- ✅ UI/UX 设计完成
- ✅ 文档编写完成
- ✅ 部署检查清单完成

**版本**：1.0.0  
**最后更新**：2024 年  
**状态**：✅ 生产就绪

---

**开始你的成长之旅吧！** 🚀

点击中间的按钮，记录你的痛苦，反思你的经历，制定你的计划。

> "痛苦是成长的信号。" — Ray Dalio
