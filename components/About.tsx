import React from 'react';
import { GiSewingNeedle } from 'react-icons/gi';
import { RiVerifiedBadgeFill } from 'react-icons/ri';
import Numbers from './subc/Numbers';

export default function About() {
    return (
        <>
            <section id='about' className='py-10'>
                <div className='maxW flex flex-col gap-y-10 lg:flex-row'>

                    <article className='lg:w-1/2'>
                        <img className='rounded-3xl' src="/loja01.jpg" alt="" />
                    </article>

                    <article className='lg:w-1/2'>
                        <p className='uppercase flex items-center gap-2 text-BlueP text-sm font-semibold justify-center lg:justify-start '><GiSewingNeedle className='text-BlueP' />Sobre nós</p>
                        <h1 className='font-Jost text-4xl text-GrayP font-medium mt-2 text-center lg:text-left'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, repudiandae!</h1>
                        <p className='text-gray-500 mt-4 text-center lg:text-left'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reprehenderit nam eaque, iure, ea molestias explicabo sapiente ex ab facere veniam nulla ducimus aliquam quas fugiat architecto assumenda recusandae beatae accusamus.</p>
                        <div className='mt-6 flex flex-col items-center gap-y-3 lg:items-start'>
                            <p className='flex items-center gap-1 uppercase text-GrayP text-sm font-semibold'><RiVerifiedBadgeFill className='text-BlueP text-xl' />Mais de 30 anos de mercado</p>
                            <p className='flex items-center gap-1 uppercase text-GrayP text-sm font-semibold'><RiVerifiedBadgeFill className='text-BlueP text-xl' />Mais de 30 anos de mercado</p>
                            <p className='flex items-center gap-1 uppercase text-GrayP text-sm font-semibold'><RiVerifiedBadgeFill className='text-BlueP text-xl' />Mais de 30 anos de mercado</p>
                            <p className='flex items-center gap-1 uppercase text-GrayP text-sm font-semibold'><RiVerifiedBadgeFill className='text-BlueP text-xl' />Mais de 30 anos de mercado</p>
                        </div>
                        <div className='flex mt-6 justify-center lg:justify-start'>
                            <a className='bg-BlueP text-white uppercase px-6 py-4' href="">Nossa Fábrica</a>
                        </div>
                    </article>
                </div>
            </section>
            <Numbers />
        </>
    );
}