import React from 'react'
import logo from "../assets/logo.png"
import { format } from 'date-fns'

const Header = () => {
  return (
    <div className='flex justify-center flex-col items-center mt-8'>
    <img src={logo} alt="" className='w-[450px] h-[50px] '/>
    <h2 className='text-accent py-3'>Journalism Without Fear or Favour</h2>
    <p className='font-semibold text-accent'>{format(new Date(), "EEEE, MMMM dd, 	yyyy")}</p>
    
    </div>
  )
}

export default Header
