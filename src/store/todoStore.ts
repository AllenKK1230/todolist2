import { create } from 'zustand';
import type { Todo, FilterType } from '@/types';
import { loadTodos, saveTodos, generateId } from '@/utils/storage';
import { mockTodos } from '@/data/mockData';

interface TodoStore {
  todos: Todo[];
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  addTodo: (title: string, description: string, priority: Todo['priority']) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (id: string, title: string, description: string, priority: Todo['priority']) => void;
  deleteTodo: (id: string) => void;
  getFilteredTodos: () => Todo[];
  getTodoById: (id: string) => Todo | undefined;
}

const initialTodos = (): Todo[] => {
  const stored = loadTodos();
  return stored.length > 0 ? stored : mockTodos;
};

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: initialTodos(),
  filter: 'all',

  setFilter: (filter) => set({ filter }),

  addTodo: (title, description, priority) => {
    const newTodo: Todo = {
      id: generateId(),
      title,
      description,
      completed: false,
      priority,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    set((state) => {
      const updated = [...state.todos, newTodo];
      saveTodos(updated);
      return { todos: updated };
    });
  },

  toggleTodo: (id) => {
    set((state) => {
      const updated = state.todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: Date.now() }
          : todo
      );
      saveTodos(updated);
      return { todos: updated };
    });
  },

  updateTodo: (id, title, description, priority) => {
    set((state) => {
      const updated = state.todos.map((todo) =>
        todo.id === id
          ? { ...todo, title, description, priority, updatedAt: Date.now() }
          : todo
      );
      saveTodos(updated);
      return { todos: updated };
    });
  },

  deleteTodo: (id) => {
    set((state) => {
      const updated = state.todos.filter((todo) => todo.id !== id);
      saveTodos(updated);
      return { todos: updated };
    });
  },

  getFilteredTodos: () => {
    const { todos, filter } = get();
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  },

  getTodoById: (id) => {
    return get().todos.find((todo) => todo.id === id);
  }
}));
