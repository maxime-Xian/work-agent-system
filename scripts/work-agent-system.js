#!/usr/bin/env node

/**
 * 工作智能体系统主控制器
 * 实现主动探测和周复盘自动化
 */

const fs = require('fs');
const path = require('path');

class WorkAgentSystem {
    constructor(workspaceDir) {
        this.workspaceDir = workspaceDir;
        this.logDir = path.join(workspaceDir, 'log');
        this.strategyDir = path.join(workspaceDir, 'strategy');
        this.growthDir = path.join(workspaceDir, 'growth');
    }

    /**
     * 主动探测检查
     */
    async proActiveCheck() {
        const alerts = [];

        // 检查日志更新频率
        const logAlert = await this.checkLogFrequency();
        if (logAlert) alerts.push(logAlert);

        // 检查目标进度更新
        const progressAlert = await this.checkProgressUpdate();
        if (progressAlert) alerts.push(progressAlert);

        return alerts;
    }

    /**
     * 检查日志更新频率
     */
    async checkLogFrequency() {
        try {
            const logFiles = fs.readdirSync(this.logDir)
                .filter(f => f.endsWith('.md'))
                .sort()
                .reverse();

            if (logFiles.length === 0) {
                return '本周尚无日志记录，建议开始记录工作事项';
            }

            const latestLog = logFiles[0];
            const stats = fs.statSync(path.join(this.logDir, latestLog));
            const daysDiff = (Date.now() - stats.mtime.getTime()) / (1000 * 60 * 60 * 24);

            if (daysDiff > 5) {
                return `日志文件 ${latestLog} 已超过5天未更新，建议补录近期工作事项`;
            }

            return null;
        } catch (error) {
            return `日志检查失败: ${error.message}`;
        }
    }

    /**
     * 检查目标进度更新
     */
    async checkProgressUpdate() {
        try {
            const progressFile = path.join(this.strategyDir, '目标与进度.md');
            if (!fs.existsSync(progressFile)) return null;

            const content = fs.readFileSync(progressFile, 'utf8');
            const stats = fs.statSync(progressFile);
            const weeksDiff = (Date.now() - stats.mtime.getTime()) / (1000 * 60 * 60 * 24 * 7);

            if (weeksDiff > 2) {
                return '目标与进度文件已超过2周未更新，建议确认当前状态';
            }

            return null;
        } catch (error) {
            return `进度检查失败: ${error.message}`;
        }
    }

    /**
     * 执行周复盘
     */
    async weeklyReview() {
        console.log('【周复盘启动】');
        
        const steps = [
            this.step1_ReadWeeklyLog(),
            this.step2_CheckProgress(),
            this.step3_GenerateReport(),
            this.step4_ExtractExperience(),
            this.step5_UpdatePreferences(),
            this.step6_CreateNextWeekLog()
        ];

        for (let i = 0; i < steps.length; i++) {
            console.log(`步骤 ${i + 1}/6: ${steps[i].name}`);
            await steps[i]();
        }

        console.log('【周复盘完成】');
    }

    async step1_ReadWeeklyLog() {
        console.log('读取本周日志...');
        // 实现日志读取逻辑
    }

    async step2_CheckProgress() {
        console.log('对比目标进度...');
        // 实现进度对比逻辑
    }

    async step3_GenerateReport() {
        console.log('生成周报...');
        // 实现报告生成逻辑
    }

    async step4_ExtractExperience() {
        console.log('提炼经验条目...');
        // 实现经验提炼逻辑
    }

    async step5_UpdatePreferences() {
        console.log('更新偏好记录...');
        // 实现偏好更新逻辑
    }

    async step6_CreateNextWeekLog() {
        console.log('创建下周日志...');
        // 实现下周日志创建逻辑
    }
}

// CLI接口
if (require.main === module) {
    const workspaceDir = process.argv[2] || process.cwd();
    const system = new WorkAgentSystem(workspaceDir);

    const command = process.argv[3];
    
    switch (command) {
        case 'check':
            system.proActiveCheck().then(alerts => {
                if (alerts.length > 0) {
                    console.log('【主动探测提醒】');
                    alerts.forEach(alert => console.log(`- ${alert}`));
                } else {
                    console.log('【系统状态正常】');
                }
            });
            break;
            
        case 'review':
            system.weeklyReview();
            break;
            
        default:
            console.log('Usage:');
            console.log('  work-agent-system <workspace> check    # 主动探测检查');
            console.log('  work-agent-system <workspace> review  # 执行周复盘');
    }
}

module.exports = WorkAgentSystem;