import { useState } from 'react';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { TodoForm } from '@/components/TodoForm';
import { TodoList } from '@/components/TodoList';
import { useTodoStore } from '@/store/todoStore';
import type { Todo } from '@/types';

function App() {
  const [editingTodo, setEditingTodo] = useState<Todo | undefined>();
  const todos = useTodoStore((state) => state.todos);
  const completedCount = todos.filter((todo) => todo.completed).length;

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header todoCount={todos.length} completedCount={completedCount} />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <FilterBar />
        
        <div className="mt-6">
          {editingTodo ? (
            <TodoForm editingTodo={editingTodo} onCancel={handleCancelEdit} />
          ) : (
            <TodoForm />
          )}
        </div>
        
        <TodoList onEdit={handleEdit} />
      </main>
      
      <footer className="text-center py-6 text-gray-400 text-sm">
        待办事项应用 - 高效管理您的日常任务
      </footer>
    </div>
  );
}

export default App;
