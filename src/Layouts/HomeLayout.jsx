import React from 'react'
import Header from '../Components/Header'
import { Outlet } from 'react-router'
import LatestNews from '../Components/LatestNews'
import Navbar from '../Components/Navbar'
import LeftAside from '../Components/HomeLayout/LeftAside'
import RightAside from '../Components/HomeLayout/RightAside'

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header />
                <section className='w-11/12 mx-auto my-4'>
                    <LatestNews />
                </section>

                <nav className='w-11/12 mx-auto my-4'>
                    <Navbar />
                </nav>

            </header>


            <main className='w-11/12 mx-auto my-4 grid grid-cols-12 gap-6  '>

                <aside className='col-span-3 sticky top-0 h-screen'>
                    <LeftAside />
                </aside>

                <section className='col-span-6'>
                    <Outlet />
                </section>
                <aside  className='col-span-3 sticky top-0 '>
                    <RightAside />
                </aside>
            </main>


        </div>
    )
}

export default HomeLayout
