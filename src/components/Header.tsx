import { ListTodo } from 'lucide-react';

interface HeaderProps {
  todoCount: number;
  completedCount: number;
}

export const Header = ({ todoCount, completedCount }: HeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white/20 p-3 rounded-xl">
            <ListTodo className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">待办事项</h1>
            <p className="text-primary-200 text-sm">高效管理您的日常任务</p>
          </div>
        </div>
        <div className="flex gap-6 mt-6">
          <div className="bg-white/10 rounded-lg px-4 py-2">
            <span className="text-2xl font-bold">{todoCount}</span>
            <span className="text-primary-200 ml-2">总任务</span>
          </div>
          <div className="bg-white/10 rounded-lg px-4 py-2">
            <span className="text-2xl font-bold text-green-300">{completedCount}</span>
            <span className="text-primary-200 ml-2">已完成</span>
          </div>
          <div className="bg-white/10 rounded-lg px-4 py-2">
            <span className="text-2xl font-bold text-yellow-300">{todoCount - completedCount}</span>
            <span className="text-primary-200 ml-2">待处理</span>
          </div>
        </div>
      </div>
    </header>
  );
};
