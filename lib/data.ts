// lib/data.ts

export interface Todo {
  id: number;
  text: string;
}

// Extend the NodeJS.Global interface to add our in-memory "database"
// This makes TypeScript aware of the new properties on the global object.
declare global {
  var todos: Todo[] | undefined;
  var nextId: number | undefined;
}

// Initialize the "database" on the global object if it doesn't exist.
// This ensures the data persists across hot reloads in development.
if (!global.todos) {
  global.todos = [
    { id: 1, text: 'Learn about Server Components' },
    { id: 2, text: 'Try out Server Actions' },
  ];
  global.nextId = 3;
}

// Simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getTodos = async (): Promise<Todo[]> => {
  await delay(1000); // Simulate a slow database query
  return global.todos as Todo[];
}

export const addTodo = async (text: string): Promise<void> => {
  await delay(500); // Simulate a slow database write
  global.todos?.push({ id: global.nextId as number, text });
  if (global.nextId) {
    global.nextId++;
  }
}

