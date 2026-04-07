#!/usr/bin/env node

/**
 * OpenClaw 工作智能体配置脚本
 * 自动配置 /work-agent 命令和智能体切换功能
 */

const fs = require('fs');
const path = require('path');

class OpenClawSetup {
    constructor() {
        this.workspaceDir = process.cwd();
        this.configFile = path.join(this.workspaceDir, 'openclaw-config.json');
        this.claudeFile = path.join(this.workspaceDir, 'CLAUDE.md');
    }

    /**
     * 生成OpenClaw配置说明
     */
    generateSetupInstructions() {
        const config = JSON.parse(fs.readFileSync(this.configFile, 'utf8'));
        
        console.log('🚀 OpenClaw 工作智能体配置指南\n');
        console.log('=' .repeat(50));
        
        console.log('\n📋 配置步骤：\n');
        
        // 步骤1：备份现有配置
        console.log('1️⃣  备份现有配置');
        console.log('   • 备份您的OpenClaw配置文件');
        console.log('   • 记录当前的智能体设置\n');
        
        // 步骤2：添加快捷命令
        console.log('2️⃣  添加快捷命令');
        console.log('   在OpenClaw配置文件中添加：');
        console.log('   ```json');
        console.log(JSON.stringify(config.slash_commands, null, 6));
        console.log('   ```\n');
        
        // 步骤3：配置智能体模式
        console.log('3️⃣  配置智能体模式');
        console.log('   添加智能体模式定义：');
        console.log('   ```json');
        console.log(JSON.stringify(config.agent_modes, null, 6));
        console.log('   ```\n');
        
        // 步骤4：设置自动切换规则
        console.log('4️⃣  设置自动切换规则');
        console.log('   配置自动识别规则：');
        console.log('   ```json');
        console.log(JSON.stringify(config.auto_switch_rules, null, 4));
        console.log('   ```\n');
        
        // 步骤5：UI设置
        console.log('5️⃣  配置界面设置');
        console.log('   ```json');
        console.log(JSON.stringify(config.ui_settings, null, 4));
        console.log('   ```\n');
        
        return config;
    }

    /**
     * 生成配置模板文件
     */
    generateConfigTemplate() {
        const templatePath = path.join(this.workspaceDir, 'openclaw-work-agent-template.json');
        
        // 生成简化版配置模板
        const template = {
            "slash_commands": {
                "work-agent": {
                    "description": "切换到工作智能体模式",
                    "trigger": "/work-agent",
                    "action": "switch_system_prompt",
                    "system_prompt_file": this.claudeFile,
                    "model": "longcat/LongCat-Flash-Chat",
                    "response_template": "✅ 已切换到工作智能体模式\n工作智能体: 您好！我是您的工作智能体，请告诉我您需要处理什么工作任务？"
                }
            }
        };
        
        fs.writeFileSync(templatePath, JSON.stringify(template, null, 2));
        console.log(`✅ 配置模板已生成: ${templatePath}`);
        
        return templatePath;
    }

    /**
     * 验证配置文件
     */
    validateConfig() {
        console.log('\n🔍 配置文件验证：\n');
        
        // 检查CLAUDE.md文件
        if (fs.existsSync(this.claudeFile)) {
            console.log('✅ CLAUDE.md 文件存在');
            const content = fs.readFileSync(this.claudeFile, 'utf8');
            if (content.includes('工作知识库导航')) {
                console.log('✅ CLAUDE.md 内容完整');
            } else {
                console.log('❌ CLAUDE.md 内容不完整');
            }
        } else {
            console.log('❌ CLAUDE.md 文件缺失');
        }
        
        // 检查配置文件
        if (fs.existsSync(this.configFile)) {
            console.log('✅ 配置文件存在');
            try {
                const config = JSON.parse(fs.readFileSync(this.configFile, 'utf8'));
                if (config.slash_commands && config.slash_commands['work-agent']) {
                    console.log('✅ 工作智能体命令配置完整');
                } else {
                    console.log('❌ 工作智能体命令配置缺失');
                }
            } catch (error) {
                console.log('❌ 配置文件格式错误');
            }
        } else {
            console.log('❌ 配置文件缺失');
        }
    }

    /**
     * 生成使用说明
     */
    generateUserGuide() {
        const guidePath = path.join(this.workspaceDir, 'OPENCLAW-SETUP-GUIDE.md');
        
        const guide = `# OpenClaw 工作智能体配置指南

## 🚀 快速开始

### 方法1：手动配置（推荐）

1. **打开OpenClaw配置文件**
   \`\`\`
   # 通常在 ~/.openclaw/config.json 或应用设置中
   \`\`\`

2. **添加快捷命令**
   在 \`slash_commands\` 部分添加：
   \`\`\`json
   {
     "work-agent": {
       "description": "切换到工作智能体模式",
       "trigger": "/work-agent",
       "action": "switch_system_prompt",
       "system_prompt_file": "./CLAUDE.md",
       "model": "longcat/LongCat-Flash-Chat"
     }
   }
   \`\`\`

3. **保存并重启OpenClaw**

### 方法2：使用配置模板

1. **复制模板文件**
   \`\`bash
   cp openclaw-work-agent-template.json ~/.openclaw/config.json
   \`\`

2. **合并到现有配置**
   将模板内容合并到您的现有配置文件中

## 🎮 使用方式

### 基本切换
\`\`
用户: /work-agent
系统: ✅ 已切换到工作智能体模式
工作智能体: 您好！我是您的工作智能体...
\`\`

### 工作对话
\`\`
用户: 我们需要制定下周的工作计划
工作智能体: 好的，让我查看您的目标进度...
[系统自动记录到 log/]
\`\`

### 切换回个人模式
\`\`
用户: /personal
系统: ✅ 已切换到个人智能体模式
\`\`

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
A: 运行 \`node test-agent-system.js\` 检查系统状态

## 📞 获取帮助

1. 查看 \`USER-GUIDE.md\` 获取详细使用说明
2. 运行配置验证：\`node setup-openclaw.js\`
3. 检查日志文件获取错误信息

---

*配置指南 | 工作智能体系统 | 2026-04-07*`;
        
        fs.writeFileSync(guidePath, guide);
        console.log(`✅ 配置指南已生成: ${guidePath}`);
        
        return guidePath;
    }

    /**
     * 执行完整配置流程
     */
    async setup() {
        console.log('🎯 开始配置OpenClaw工作智能体...\n');
        
        // 生成配置说明
        this.generateSetupInstructions();
        
        // 生成配置模板
        this.generateConfigTemplate();
        
        // 验证配置
        this.validateConfig();
        
        // 生成用户指南
        this.generateUserGuide();
        
        console.log('\n🎉 配置完成！');
        console.log('\n📚 生成的文件：');
        console.log('   • openclaw-config.json - 完整配置文件');
        console.log('   • openclaw-work-agent-template.json - 配置模板');
        console.log('   • OPENCLAW-SETUP-GUIDE.md - 配置指南');
        
        console.log('\n🚀 下一步：');
        console.log('   1. 阅读 OPENCLAW-SETUP-GUIDE.md');
        console.log('   2. 按照指南配置OpenClaw');
        console.log('   3. 在OpenClaw中测试 /work-agent 命令');
        console.log('   4. 开始您的高效工作之旅！');
    }
}

// 执行配置
if (require.main === module) {
    const setup = new OpenClawSetup();
    setup.setup();
}

module.exports = OpenClawSetup;