import React from 'react';
import LineHeader from './subc/LineHeader';
import Navbar from './subc/Navbar';

export default function Header() {
    return (
        <>
            <LineHeader />
            <header className='bg-white py-4'>
                <div className='maxW flex justify-between items-center lg:flex-col lg:justify-center'>
                    <article className='flex items-center justify-center'>
                        <img className='w-[200px]' src="/logo.png" alt="" />
                    </article>

                    <article className='lg:w-full lg:mt-2 lg:flex lg:justify-center'>
                        <Navbar />
                    </article>
                </div>
            </header>
        </>
    );
}