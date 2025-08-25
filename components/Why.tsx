import React from 'react';
import { GiFlowerStar } from 'react-icons/gi';

export default function Why() {
    const services = [
        { name: 'Textile services', percentage: 85 },
        { name: 'Industrial Work', percentage: 95 },
        { name: 'Home Textiles', percentage: 65 }
    ];

    return (
        <>
            <section id='luiza' className='bg-gray-100'>
                <div className='flex'>
                    <article className='bgWhy lg:w-1/2'>

                    </article>

                    <article className='py-20 flex flex-col  lg:w-1/2 px-8'>
                        <p className="uppercase flex items-center gap-2 text-blue-600 text-sm font-semibold justify-center lg:justify-start">
                            <GiFlowerStar className="text-blue-600" />
                            Confecção luiza
                        </p>
                        <h1 className='font-bold text-4xl text-GrayP  mt-2  uppercase text-center lg:text-left'>Por que nos escolher?</h1>
                        <p className="text-gray-500 mt-4 text-center lg:max-w-[700px] mb-12 lg:text-left">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est dicta explicabo quas laudantium mollitia voluptatum blanditiis voluptatibus consequatur aspernatur quo.
                        </p>

                        {/* Chart Section */}
                        <div className="w-full max-w-xl space-y-8">
                            {services.map((service, index) => (
                                <div key={index} className="relative">
                                    {/* Service Name */}
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="text-GrayP font-medium text-lg">{service.name}</h3>
                                        <span className="text-BlueP font-bold text-lg">{service.percentage}%</span>
                                    </div>

                                    {/* Progress Bar Background */}
                                    <div className="w-full h-1 bg-gray-100 relative">
                                        {/* Progress Bar Fill */}
                                        <div
                                            className="h-full bg-GrayP transition-all duration-1000 ease-out relative"
                                            style={{ width: `${service.percentage}%` }}
                                        >
                                            {/* Tilted line at the end */}
                                            <div className="absolute -right-0 -top-1 w-0.5 h-3 bg-GrayP transform rotate-12 origin-bottom"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='flex mt-8 justify-center lg:justify-start'>
                            <a className='bg-BlueP text-white uppercase px-6 py-4' href="">Faça um orçamento</a>
                        </div>
                    </article>
                </div>
            </section>
        </>
    );
}