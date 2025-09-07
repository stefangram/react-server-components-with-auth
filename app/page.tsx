import React, { Suspense } from 'react';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';

export default () => (
  <div>
    <h1>Todo List</h1>
    <AddTodoForm />
    <Suspense fallback={<div>Loading todos...</div>}>
      <TodoList />
    </Suspense>
  </div>
);