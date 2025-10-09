import './App.css'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { Suspense } from 'react';
import { Loader } from '@mantine/core';

function App() {
  return (
    <>
    <Suspense fallback={<Loader />}>
      <RouterProvider 
        router={router}
      />
    </Suspense>
    </>
  );
}

export default App
