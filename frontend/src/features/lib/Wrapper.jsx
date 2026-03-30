import React, { use } from 'react'
import { useAuthStore } from '../store/AuthStore'
import { Navigate } from 'react-router'

const Wrapper = ({ children }) => {
  const { authUser } = useAuthStore();

  if (!authUser) {
    return <Navigate to="/login" replace />
  }

  return children
}


export default Wrapper
