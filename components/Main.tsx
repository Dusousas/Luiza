import React from 'react';

export default function Main() {
    return (
        <>
            <section className='p-6 bg-gray-100'>
                <div className='bgMain'>
                    <div className='bg-BlueP/95 w-full py-20 gap-10 z-10 flex flex-col justify-between p-6  lg:flex-row'>

                        <article className='flex flex-col justify-center lg:w-1/2'>
                            <p className='uppercase text-white text-center font-semibold'>Há várias gerações vestindo você na medida certa</p>
                            <h1 className='font-Jost mt-4 text-white text-center font-medium lg:text-6xl'>Confecção própria e de uniformes profissionais.</h1>
                            <p className='text-center mt-4 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis ut similique reprehenderit, natus accusantium maxime eveniet minus quos assumenda aperiam.</p>
                            <div className='flex mt-6 justify-center'>
                                <a className='bg-white text-BlueP uppercase px-6 py-4' href="">Faça um orçamento</a>
                            </div>
                        </article>

                        <article className='flex justify-center lg:w-1/2' >
                            <img src="/loja04.jpg" alt="" />
                        </article>

                    </div>
                </div>
            </section>
        </>
    );
}