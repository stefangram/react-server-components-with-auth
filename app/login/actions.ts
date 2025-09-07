'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const login = async (formData: FormData) => {
  const username = formData.get('username');
  const password = formData.get('password');

  // In a real application, you would validate these against a database.
  // For this example, we'll use hardcoded credentials.
  if (username === 'user' && password === 'password') {
    try {
      // @ts-ignore
      cookies().set('auth', 'true', { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
    } catch (error) {
      console.error('Failed to set cookie:', error);
      // If setting the cookie fails, we can't proceed with login.
      return redirect('/login?error=Session error');
    }
    redirect('/');
  } else {
    // Handle failed login.
    // For simplicity, we'll redirect back to the login page with an error message.
    redirect('/login?error=Invalid credentials');
  }
}
