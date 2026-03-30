import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from './app.router.jsx'
import { useAuthStore } from './features/store/AuthStore.jsx'
import { useEffect } from 'react'


const App = () => {
  const { isCheckingAuth, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  if(isCheckingAuth){
    return (
      <div className='w-full h-screen flex items-center justify-center text-2xl font-bold text-gray-500'>
        Loading...
      </div>
    )
  }
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
