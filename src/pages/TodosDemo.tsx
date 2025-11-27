import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface TodoRow {
  id: number;
  task?: string | null;
  completed?: boolean | null;
  created_at?: string | null;
}

const TodosDemo: React.FC = () => {
  const [todos, setTodos] = useState<TodoRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      const { data, error } = await supabase.from('todos').select('*').order('id', { ascending: true });
      if (error) {
        setError(error.message);
        setTodos([]);
        return;
      }
      setTodos(data ?? []);
    };
    load();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Todos (Supabase)</h1>
      {error && <div className="text-red-400 mb-3">{error}</div>}
      {todos.length === 0 ? (
        <div className="text-slate">No rows in todos</div>
      ) : (
        <ul className="space-y-2">
          {todos.map((t) => (
            <li key={t.id} className="border border-lime/20 rounded-lg p-3">
              <div className="font-semibold">{t.task ?? `(id ${t.id})`}</div>
              {t.completed != null && (
                <div className="text-slate text-sm">Completed: {String(t.completed)}</div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodosDemo;
