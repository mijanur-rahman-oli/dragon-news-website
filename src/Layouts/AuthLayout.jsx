import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <div className='bg-base-200 min-h-screen '>
        <header className='p-4'>
            <Navbar></Navbar>
        </header>
        <main className='mt-20'>
            <Outlet></Outlet>
        </main>
      
    </div>
  )
}

export default AuthLayout
