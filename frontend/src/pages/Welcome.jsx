import React, { useEffect, useState } from 'react'
import { useAuthStore } from '../features/store/AuthStore'
import { useNavigate } from 'react-router'

const Welcome = () => {

    const naviagte = useNavigate()
    const [currentTime, setCurrentTime] = useState(new Date())

    const { authUser } = useAuthStore()

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    return (
        <div className='w-full h-screen bg-cover relative bg-black flex items-center justify-center'>
            <div className='w-full h-full absolute opacity-30 z-1'>
                <img className='bg-cover bg-center w-full h-full' src="https://i.pinimg.com/1200x/0f/10/ea/0f10ea5bf6b94eaaff1762a8e1655e13.jpg" alt="" />
            </div>
            <div className='z-2 w-full h-full relative flex flex-col gap-8 p-8 items-center justify-center'>
                <div className='w-full h-full flex gap-4 items-center'>
                    <div className='gap-4 flex h-full flex-col'>
                        <div className='w-[30vw] h-auto rounded-xl bg-white/30 backdrop-blur-sm border-2 border-white/30'>
                            <div className='flex flex-col items-center justify-center gap-4 w-full h-full p-8'>
                                <div className='text-white text-center'>
                                    <h2 className='text-4xl mb-2'>
                                        {currentTime.toLocaleTimeString('en-US', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            second: '2-digit',
                                        })}
                                    </h2>
                                    <p className='text-2xl mb-4'>
                                        {currentTime.toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className='w-[30vw] h-full rounded-xl bg-white/30 backdrop-blur-sm border-2 border-white/30 p-6'>
                            <div className='flex items-center justify-between mb-6'>
                                <div>
                                    <p className='text-sm uppercase tracking-[0.4em] text-white/70'>
                                        {currentTime.toLocaleDateString('en-US', { month: 'long' })}
                                    </p>
                                    <h3 className='text-3xl font-semibold text-white'>
                                        {currentTime.getFullYear()}
                                    </h3>
                                </div>
                                <div className='rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/80'>
                                    {currentTime.toLocaleDateString('en-US', { weekday: 'short' })}
                                </div>
                            </div>
                            <div className='grid grid-cols-7 gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2'>
                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                                    <div key={day} className='text-center'>
                                        {day}
                                    </div>
                                ))}
                            </div>
                            <div className='grid grid-cols-7 gap-2 text-sm'>
                                {Array.from({ length: new Date(currentTime.getFullYear(), currentTime.getMonth(), 1).getDay() }, (_, index) => (
                                    <div key={`blank-${index}`} className='h-12 rounded-lg bg-white/5'></div>
                                ))}
                                {Array.from({ length: new Date(currentTime.getFullYear(), currentTime.getMonth() + 1, 0).getDate() }, (_, index) => {
                                    const day = index + 1
                                    const isToday = day === currentTime.getDate()
                                    return (
                                        <div
                                            key={day}
                                            className={`h-12 rounded-xl flex items-center justify-center ${isToday ? 'bg-white text-black font-semibold' : 'bg-white/10 text-white/80 hover:bg-white/20'} transition-colors`}
                                        >
                                            {day}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                    <div className='w-full relative h-full bg-white/20 backdrop-blur-sm border-2 flex flex-col gap-5 items-center justify-center border-white/30 rounded-2xl'>
                   <div className='h-[10vh] absolute top-2 w-full flex items-center justify-between px-5'>
                    <h1 className='text-xl ml-4 text-white'>
                        {authUser ? `Welcome back, ${authUser.user.username}!` : 'Welcome to Study Planner'}
                    </h1>
                     <button className='bg-white text-black px-10 cursor-pointer font-semibold py-3 rounded-full hover:bg-gray-200 transition-colors'>
                        View Profile
                    </button>
                   </div>
                        <p className='text-xl w-1/2 text-center text-white'>Turn your goals into a clear study routine. This app creates a personalized study plan based on your subjects, available time, and deadlines, helping you stay organized, focused, and consistent every day.
                        </p>
                         <button className='bg-white text-black px-20 cursor-pointer font-semibold py-3 rounded-full hover:bg-gray-200 transition-colors'>
                        Create Now
                    </button>
                    </div>
                </div>
                <div className='w-[50vw] rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 h-[10vh] flex items-center justify-between px-2'>
                    <h1 className='text-xl ml-4 text-white'>Create your perfect Study Planner</h1>
                    <button className='bg-white text-black px-10 cursor-pointer font-semibold py-3 rounded-full hover:bg-gray-200 transition-colors'
                    onClick={()=> naviagte('/create')}
                    >
                        Create Now
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Welcome
