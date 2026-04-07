#!/usr/bin/env node

/**
 * 工作智能体系统测试脚本
 */

const fs = require('fs');
const path = require('path');

// 测试工作目录
const workspaceDir = process.cwd();

console.log('🧪 工作智能体系统测试开始\n');

// 1. 检查文件结构
console.log('1. 检查文件结构...');
const requiredFiles = [
    'CLAUDE.md',
    'context/公司与产品.md',
    'context/角色与团队.md', 
    'context/利益相关者.md',
    'strategy/当前工作方向.md',
    'strategy/目标与进度.md',
    'growth/经验与教训.md',
    'growth/工作模式与偏好.md',
    'log/2026-W15.md'
];

let structureOk = true;
requiredFiles.forEach(file => {
    const filePath = path.join(workspaceDir, file);
    if (fs.existsSync(filePath)) {
        console.log(`   ✅ ${file}`);
    } else {
        console.log(`   ❌ ${file} - 缺失`);
        structureOk = false;
    }
});

// 2. 检查CLAUDE.md内容
console.log('\n2. 检查CLAUDE.md内容...');
const claudeContent = fs.readFileSync(path.join(workspaceDir, 'CLAUDE.md'), 'utf8');
if (claudeContent.includes('工作知识库导航') && claudeContent.includes('主动探测规则')) {
    console.log('   ✅ CLAUDE.md 包含必要内容');
} else {
    console.log('   ❌ CLAUDE.md 内容不完整');
    structureOk = false;
}

// 3. 检查日志文件格式
console.log('\n3. 检查日志文件格式...');
const logContent = fs.readFileSync(path.join(workspaceDir, 'log/2026-W15.md'), 'utf8');
if (logContent.includes('Guardian 创建') && logContent.includes('关键事项')) {
    console.log('   ✅ 日志文件格式正确');
} else {
    console.log('   ❌ 日志文件格式错误');
    structureOk = false;
}

// 4. 检查经验条目格式
console.log('\n4. 检查经验条目格式...');
const expContent = fs.readFileSync(path.join(workspaceDir, 'growth/经验与教训.md'), 'utf8');
if (expContent.includes('EXP-001') && expContent.includes('触发情境')) {
    console.log('   ✅ 经验条目格式正确');
} else {
    console.log('   ❌ 经验条目格式错误');
    structureOk = false;
}

// 5. 测试主动探测
console.log('\n5. 测试主动探测功能...');
try {
    const logFile = path.join(workspaceDir, 'log/2026-W15.md');
    const stats = fs.statSync(logFile);
    const daysDiff = (Date.now() - stats.mtime.getTime()) / (1000 * 60 * 60 * 24);
    
    if (daysDiff < 5) {
        console.log('   ✅ 日志更新频率正常');
    } else {
        console.log('   ⚠️  日志超过5天未更新');
    }
} catch (error) {
    console.log(`   ❌ 主动探测测试失败: ${error.message}`);
    structureOk = false;
}

// 总结
console.log('\n📊 测试结果总结：');
if (structureOk) {
    console.log('🎉 工作智能体系统搭建成功！');
    console.log('\n🚀 下一步操作：');
    console.log('1. 在OpenClaw中引用 CLAUDE.md 作为入口');
    console.log('2. 开始正常使用，系统会自动维护日志');
    console.log('3. 周五说「做周复盘」执行复盘流程');
    console.log('4. 定期查看 growth/ 中的经验积累');
} else {
    console.log('❌ 系统存在问题，请检查上述错误');
}

console.log('\n🧪 测试完成');