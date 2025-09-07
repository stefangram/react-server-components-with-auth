'use server';

import { addTodo as addTodoToDb } from '@/lib/data';
import { revalidatePath } from 'next/cache';

export const addTodo = async (formData: FormData) => {
  const text = formData.get('todo');
  if (typeof text !== 'string' || text.trim().length === 0) {
    // You might want to handle this error more gracefully
    return;
  }

  await addTodoToDb(text);

  // Revalidate the home page to show the new todo
  revalidatePath('/');
}
