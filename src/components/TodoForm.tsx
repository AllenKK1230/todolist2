import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Todo, PriorityType } from '@/types';
import { useTodoStore } from '@/store/todoStore';

interface TodoFormProps {
  editingTodo?: Todo;
  onCancel?: () => void;
}

const priorityOptions: { value: PriorityType; label: string; color: string }[] = [
  { value: 'low', label: '低', color: 'bg-green-100 text-green-700' },
  { value: 'medium', label: '中', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'high', label: '高', color: 'bg-red-100 text-red-700' },
];

export const TodoForm = ({ editingTodo, onCancel }: TodoFormProps) => {
  const [title, setTitle] = useState(editingTodo?.title || '');
  const [description, setDescription] = useState(editingTodo?.description || '');
  const [priority, setPriority] = useState<PriorityType>(editingTodo?.priority || 'medium');
  
  const addTodo = useTodoStore((state) => state.addTodo);
  const updateTodo = useTodoStore((state) => state.updateTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTodo) {
      updateTodo(editingTodo.id, title.trim(), description.trim(), priority);
    } else {
      addTodo(title.trim(), description.trim(), priority);
    }

    setTitle('');
    setDescription('');
    setPriority('medium');
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {editingTodo ? '编辑任务' : '添加新任务'}
      </h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">任务标题</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入任务标题..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          required
        />
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">任务描述</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="输入任务描述..."
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
        />
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">优先级</label>
        <div className="flex gap-3">
          {priorityOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setPriority(option.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                priority === option.value
                  ? `${option.color} ring-2 ring-offset-2 ring-current`
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-all font-medium"
        >
          <Plus className="w-5 h-5" />
          {editingTodo ? '保存修改' : '添加任务'}
        </button>
        {editingTodo && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-medium"
          >
            取消
          </button>
        )}
      </div>
    </form>
  );
};
