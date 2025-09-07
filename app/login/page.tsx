import React, { Suspense } from 'react';
import LoginForm from './login-form';

export default () => (
  <Suspense fallback={<div>Loading...</div>}>
    <LoginForm />
  </Suspense>
);