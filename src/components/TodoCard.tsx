import { Check, Edit2, Trash2, Clock, AlertCircle } from 'lucide-react';
import type { Todo } from '@/types';
import { useTodoStore } from '@/store/todoStore';

interface TodoCardProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

const priorityConfig = {
  low: { label: '低优先级', color: 'bg-green-100 text-green-700', icon: 'low' },
  medium: { label: '中优先级', color: 'bg-yellow-100 text-yellow-700', icon: 'medium' },
  high: { label: '高优先级', color: 'bg-red-100 text-red-700', icon: 'high' },
};

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const TodoCard = ({ todo, onEdit }: TodoCardProps) => {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const priority = priorityConfig[todo.priority];

  return (
    <div
      className={`bg-white rounded-xl shadow-md p-5 transition-all duration-300 hover:shadow-lg ${
        todo.completed ? 'opacity-70' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => toggleTodo(todo.id)}
          className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-primary-500 hover:bg-primary-50'
          }`}
        >
          {todo.completed && <Check className="w-5 h-5" />}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3
              className={`font-semibold text-gray-800 ${
                todo.completed ? 'line-through text-gray-400' : ''
              }`}
            >
              {todo.title}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${priority.color}`}>
              {priority.label}
            </span>
          </div>
          
          {todo.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {todo.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDate(todo.createdAt)}
            </span>
            {todo.updatedAt !== todo.createdAt && (
              <span className="flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                更新于 {formatDate(todo.updatedAt)}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(todo)}
            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
            title="编辑任务"
          >
            <Edit2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="删除任务"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
