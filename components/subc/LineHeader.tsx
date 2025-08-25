import React from 'react';
import { BsFillStopwatchFill } from 'react-icons/bs';
import { FaFacebookSquare, FaInstagramSquare, FaWhatsappSquare } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';


export default function LineHeader() {
    return (
        <>
            <section className='bg-GrayP py-2'>
                <div className='maxW flex flex-col justify-center items-center lg:flex-row lg:justify-between'>
                    <article className='flex flex-col lg:gap-10 lg:flex-row'>
                        <p className='text-white flex items-center text-sm gap-1 uppercase'><BsFillStopwatchFill />Segunda - Sexta 08h00 - 18h00</p>
                        <p className='text-white flex items-center text-sm gap-1 uppercase'><FaLocationDot />Rua Bento de Mello, 311 - Torrinha-SP</p>
                    </article>

                    <article className='flex mt-2 gap-2 lg:mt-0'>
                        <a className='text-xl text-white' href="/"><FaInstagramSquare /></a>
                        <a className='text-xl text-white' href="/"><FaFacebookSquare /></a>
                        <a className='text-xl text-white' href="/"><FaWhatsappSquare /></a>
                    </article>
                </div>
            </section>
        </>
    );
}