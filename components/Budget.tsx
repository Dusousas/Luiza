import React from 'react';
import Form from './subc/Form';
import { FaFacebookSquare, FaInstagramSquare, FaWhatsappSquare } from 'react-icons/fa';

export default function Budget() {
    return (
        <>
            <section id='contact' className=''>
                <div className='bgMain'>
                    <div className='bg-BlueP/95 w-full py-20 gap-10 z-10 flex flex-col justify-between px-8 lg:flex-row'>

                        <article className='flex flex-col justify-center lg:w-1/2'>
                            <h2 className='font-bold text-3xl text-white uppercase'>Onde nos encontrar</h2>
                            <p className='text-white mt-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Temporibus, dolores!</p>
                            <article className='flex mt-4 gap-2'>
                                <a className='text-xl text-white' href="/"><FaInstagramSquare /></a>
                                <a className='text-xl text-white' href="/"><FaFacebookSquare /></a>
                                <a className='text-xl text-white' href="/"><FaWhatsappSquare /></a>
                            </article>
                            <div className='mt-4'>
                                <iframe className='w-full' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14751.36228616187!2d-48.18165263446498!3d-22.435025689733504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c7739b1c159ec7%3A0xbe53d24e352d156b!2sTorrinha%2C%20SP%2C%2017360-000!5e0!3m2!1spt-BR!2sbr!4v1756148468422!5m2!1spt-BR!2sbr" width="600" height="350"></iframe>
                            </div>
                        </article>

                        <article className='flex flex-col justify-center lg:w-1/2 px-10 border-l-2 border-white py-10' >
                            <h2 className='font-bold text-3xl text-white uppercase max-w-[600px]'>Solicite um orçamento sem compromisso</h2>
                            <Form />
                        </article>

                    </div>
                </div>
            </section>
        </>
    );
}