import type { Todo } from '@/types';

export const mockTodos: Todo[] = [
  {
    id: '1',
    title: '完成项目文档',
    description: '编写项目需求文档和技术架构文档，确保文档完整且清晰',
    completed: false,
    priority: 'high',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000
  },
  {
    id: '2',
    title: '代码审查',
    description: '审查团队成员提交的PR，检查代码质量和安全性',
    completed: true,
    priority: 'medium',
    createdAt: Date.now() - 172800000,
    updatedAt: Date.now() - 86400000
  },
  {
    id: '3',
    title: '团队会议',
    description: '参加周一上午的团队例会，汇报上周工作进展',
    completed: false,
    priority: 'medium',
    createdAt: Date.now() - 43200000,
    updatedAt: Date.now() - 43200000
  },
  {
    id: '4',
    title: '学习新技术',
    description: '学习React 18新特性和Zustand状态管理',
    completed: false,
    priority: 'low',
    createdAt: Date.now() - 259200000,
    updatedAt: Date.now() - 259200000
  },
  {
    id: '5',
    title: '更新依赖',
    description: '更新项目中的npm依赖包，修复安全漏洞',
    completed: false,
    priority: 'high',
    createdAt: Date.now() - 3600000,
    updatedAt: Date.now() - 3600000
  }
];
