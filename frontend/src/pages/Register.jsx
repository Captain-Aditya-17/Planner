import React, { useState } from 'react'
import { Link } from 'react-router'
import { useAuthStore } from '../features/store/AuthStore.jsx'
import { useNavigate } from 'react-router-dom'


const Register = () => {

  const {register} = useAuthStore()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }))
  }


  const handleSubmit = async(e)=> {
    e.preventDefault()
     await register(formData)
    navigate('/')

  }
  return (
    <div className='w-full h-screen bg-[#2B2738] flex items-center justify-center p-4'>
      <div className='w-full h-full overflow-hidden rounded-xl relative'>
        <img src="https://i.pinimg.com/736x/71/4c/b9/714cb96d63b67fd5b252d8522768a68c.jpg" className='w-full h-full object-cover' alt="" />
        <div className=' absolute bottom-20  w-full text-center '>
          <h1 className='text-4xl  text-white font-sans'>Work According to Plans</h1>
        </div>
      </div>
      <div className='w-full h-full'>
        <div className='bg-[#2B2738] flex flex-col items-center justify-center h-full p-8'>
          <div className='w-full max-w-md'>
            <h2 className='text-3xl font-light text-white mb-2'>Create an account</h2>
            <p className='text-gray-400 text-sm mb-6'>
              Already have an account? <Link to="/login" className='text-purple-400 hover:underline'>Log in</Link>
            </p>

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='flex gap-4'>
                <input 
                  type='text' 
                  name='username'
                  placeholder='Username' 
                  value={formData.username}
                  onChange={handleChange}
                  className='flex-1 outline-none bg-[#3D3649] text-white placeholder-gray-500 px-4 py-3 rounded' 
                />
               
              </div>

              <input 
                type='email' 
                name='email'
                placeholder='Email' 
                value={formData.email}
                onChange={handleChange}
                className='w-full outline-none bg-[#3D3649] text-white placeholder-gray-500 px-4 py-3 rounded' 
              />

              <div className='relative'>
                <input 
                  type='password' 
                  name='password'
                  placeholder='Enter your password' 
                  value={formData.password}
                  onChange={handleChange}
                  className='w-full outline-none bg-[#3D3649] text-white placeholder-gray-500 px-4 py-3 rounded' 
                />
              </div>

              <button type='submit' className='w-full bg-[#6E54B5] text-white font-semibold py-3 rounded-md cursor-pointer'>
                Create account
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
