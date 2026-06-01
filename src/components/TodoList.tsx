import { ClipboardList } from 'lucide-react';
import { useTodoStore } from '@/store/todoStore';
import { TodoCard } from './TodoCard';
import type { Todo } from '@/types';

interface TodoListProps {
  onEdit: (todo: Todo) => void;
}

export const TodoList = ({ onEdit }: TodoListProps) => {
  const filteredTodos = useTodoStore((state) => state.getFilteredTodos());

  if (filteredTodos.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <ClipboardList className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-600 mb-2">暂无任务</h3>
        <p className="text-gray-400">添加一个新任务开始您的待办列表</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredTodos.map((todo) => (
        <TodoCard key={todo.id} todo={todo} onEdit={onEdit} />
      ))}
    </div>
  );
};
