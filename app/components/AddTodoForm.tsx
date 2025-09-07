'use client';

import { addTodo } from '../actions';
import React, { useRef } from 'react';

export default () => {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await addTodo(formData);
        formRef.current?.reset();
      }}
    >
      <input type="text" name="todo" placeholder="Add a new todo" />
      <button type="submit">Add</button>
    </form>
  );
}
