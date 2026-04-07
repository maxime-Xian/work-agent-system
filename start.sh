#!/bin/bash

# 工作智能体系统启动脚本
# 确保在正确的环境中启动工作智能体

WORKSPACE_DIR="/Users/maxime.xian/work-agent-system"
PERSONAL_DIR="/Users/maxime.xian/.openclaw/workspace"

echo "🚀 工作智能体系统启动中..."
echo ""

# 检查工作区
if [ "$PWD" != "$WORKSPACE_DIR" ]; then
    echo "📁 切换到工作智能体工作区..."
    cd "$WORKSPACE_DIR"
    echo "✅ 当前目录: $PWD"
else
    echo "✅ 已在工作智能体工作区"
fi

echo ""
echo "🔍 系统检查:"

# 检查必要文件
if [ -f "CLAUDE.md" ]; then
    echo "✅ CLAUDE.md 存在"
else
    echo "❌ CLAUDE.md 缺失"
    exit 1
fi

if [ -d "context" ] && [ -d "strategy" ] && [ -d "log" ] && [ -d "growth" ]; then
    echo "✅ 所有必要目录存在"
else
    echo "❌ 部分目录缺失"
    exit 1
fi

echo ""
echo "📚 可用命令:"
echo "  cat README.md              # 查看系统说明"
echo "  cat QUICK-START.md         # 快速开始指南"
echo "  cat USER-GUIDE.md          # 详细使用指南"
echo "  node test-agent-system.js  # 运行系统测试"
echo ""
echo "🎯 开始使用工作智能体系统!"
echo "   工作区: $WORKSPACE_DIR"
echo "   个人智能体: $PERSONAL_DIR"
echo ""
echo "⚠️  提醒: 这是独立的工作智能体，与个人智能体完全隔离"