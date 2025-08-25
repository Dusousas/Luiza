

import React from "react";
import { FaTshirt } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function CardSlideService() {
  const services = [
    {
      title: "Serviço 1",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corrupti, voluptate.",
    },
    {
      title: "Serviço 2",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse, unde.",
    },
    {
      title: "Serviço 3",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum, pariatur.",
    },
    {
      title: "Serviço 4",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, cupiditate.",
    },
    {
      title: "Serviço 5",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, sequi.",
    },
  ];

  return (
    <section className="py-0">
      <div className="maxW">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 2500, // tempo entre os slides (ms)
            disableOnInteraction: false, // continua mesmo após interação
          }}
          loop={true} // permite looping infinito
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white px-8 py-10 max-w-[350px] min-h-[400px] rounded-3xl mx-auto flex flex-col justify-between mt-20">
                <div>
                  <div className="bg-gray-100 h-20 w-20 flex items-center justify-center rounded-full mb-8">
                    <FaTshirt className="text-3xl text-GrayP" />
                  </div>
                  <h1 className="text-2xl font-semibold font-Jost uppercase">
                    {service.title}
                  </h1>
                  <p className="mt-6">{service.desc}</p>
                </div>
                <div className="mt-6">
                  <a
                    className="uppercase font-Jost font-semibold underline"
                    href="#"
                  >
                    Ver mais
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
