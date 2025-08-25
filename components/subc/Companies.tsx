"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

export default function Companies() {
    const logos = [
        "/clientes/01.gif",
        "/clientes/02.gif",
        "/clientes/03.gif",
        "/clientes/04.gif",
        "/clientes/05.gif",
        "/clientes/06.gif",
        "/clientes/07.gif",
        "/clientes/08.gif",
        "/clientes/09.gif",
        "/clientes/10.gif",
        "/clientes/01.gif",
        "/clientes/02.gif",
        "/clientes/03.gif",
        "/clientes/04.gif",
        "/clientes/05.gif",
    ];

    return (
        <section className="py-4 max-w-[1719px] mx-auto bg-white">
            <h2 className="text-center font-bold font-Jost text-xl mb-4 uppercase lg:text-2xl">Empresas que Confiam em Nós</h2>
            <Swiper
                modules={[Autoplay]}
                spaceBetween={4}
                slidesPerView={4}
                loop={true}
                autoplay={{
                    delay: 1000,
                    disableOnInteraction: false,
                }}
                speed={1500} // transição suave
                breakpoints={{
                    1024: {
                        slidesPerView: 10,
                    },
                }}
                className="flex items-center justify-center w-full"
            >
                {logos.map((logo, index) => (
                    <SwiperSlide key={index} className="flex justify-center items-center w-full">
                        <img
                            className="border border-BlueP rounded-md"
                            src={logo}
                            alt={`Cliente ${index + 1}`}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}