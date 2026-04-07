# OpenClaw 工作智能体配置指南

## 🚀 快速开始

### 方法1：手动配置（推荐）

1. **打开OpenClaw配置文件**
   ```
   # 通常在 ~/.openclaw/config.json 或应用设置中
   ```

2. **添加快捷命令**
   在 `slash_commands` 部分添加：
   ```json
   {
     "work-agent": {
       "description": "切换到工作智能体模式",
       "trigger": "/work-agent",
       "action": "switch_system_prompt",
       "system_prompt_file": "/Users/maxime.xian/work-agent-system/CLAUDE.md",
       "model": "longcat/LongCat-Flash-Chat"
     }
   }
   ```

3. **保存并重启OpenClaw**

### 方法2：使用配置模板

1. **复制模板文件**
   ``bash
   cp openclaw-work-agent-template.json ~/.openclaw/config.json
   ``

2. **合并到现有配置**
   将模板内容合并到您的现有配置文件中

## 🎮 使用方式

### 基本切换
``
用户: /work-agent
系统: ✅ 已切换到工作智能体模式
工作智能体: 您好！我是您的工作智能体...
``

### 工作对话
``
用户: 我们需要制定下周的工作计划
工作智能体: 好的，让我查看您的目标进度...
[系统自动记录到 log/]
``

### 切换回个人模式
``
用户: /personal
系统: ✅ 已切换到个人智能体模式
``

## ⚙️ 高级配置

### 自动切换规则
配置系统根据对话内容自动切换智能体：
- 工作相关词汇 → 工作智能体
- 个人相关词汇 → 个人智能体

### UI设置
- 显示模式指示器
- 快速切换按钮
- 上下文建议

## 🔧 故障排除

### 常见问题

**Q: 命令不生效？**
A: 检查配置文件路径是否正确，重启OpenClaw

**Q: 系统提示词未加载？**
A: 确认 CLAUDE.md 文件路径和权限

**Q: 切换后功能不正常？**
A: 运行 `node test-agent-system.js` 检查系统状态

## 📞 获取帮助

1. 查看 `USER-GUIDE.md` 获取详细使用说明
2. 运行配置验证：`node setup-openclaw.js`
3. 检查日志文件获取错误信息

---

*配置指南 | 工作智能体系统 | 2026-04-07*