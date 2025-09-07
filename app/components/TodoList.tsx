// app/components/TodoList.tsx
import { getTodos } from '@/lib/data';
import React from 'react';

export default async () => {
  const todos = await getTodos();

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
