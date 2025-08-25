import React from 'react';
import { motion } from 'framer-motion';
import { GiFlowerStar } from 'react-icons/gi';
import CardSlideService from './subc/CardSlideService';
import Companies from './subc/Companies';

export default function Services() {
    // Variantes de animação para a imagem da agulha (esquerda)
    const sewingVariants = {
        animate: {
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut" as const, // 👈 garante tipagem correta
            },
        },
    };

    // Variantes de animação para a imagem da linha (direita)
    const threadVariants = {
        animate: {
            x: [0, 15, -10, 0],
            y: [0, -10, 0],
            rotate: [0, -3, 3, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const,
                delay: 0.5,
            },
        },
    };

    return (
        <>
        <section id='services' className="bg-gray-100 py-20 overflow-x-hidden">
            <div className="maxW relative">
                <p className="uppercase flex items-center gap-2 text-BlueP text-sm font-semibold justify-center">
                    <GiFlowerStar className="text-BlueP" />
                    Nossos Serviços
                </p>
                <h1 className="font-Jost text-4xl text-GrayP font-medium mt-2 text-center">
                    Lorem ipsum dolor sit amet consectetur adipisicing.
                </h1>
                <p className="text-gray-500 mt-4 text-center lg:max-w-[700px] lg:mx-auto">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Est dicta explicabo quas laudantium mollitia voluptatum blanditiis voluptatibus consequatur aspernatur quo.
                </p>

                <CardSlideService />

                <div>
                    {/* Imagem da agulha com animação flutuante */}
                    <motion.img
                        className="absolute top-30 lg:left-[-80px]"
                        src="/sewing.png"
                        alt="Agulha de costura"
                        variants={sewingVariants}
                        animate="animate"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    />

                    {/* Imagem da linha com animação */}
                    <motion.img
                        className="hidden lg:absolute lg:top-0 right-[-80px]"
                        src="/thread.png"
                        alt="Linha de costura"
                        variants={threadVariants}
                        animate="animate"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    />
                </div>
            </div>
        </section>
        <Companies />
      </>
    );
}
