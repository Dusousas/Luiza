import React from 'react';

export default function Form() {
    return (
        <>
            <form className='mt-10' action="">
                <div className='flex flex-col gap-4 lg:flex-row'>
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='Nome Completo' type="text" name="" id="" />
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='Seu Email' type="text" name="" id="" />
                </div>
                <div className='flex flex-col gap-4 lg:flex-row'>
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='Razão Social' type="text" name="" id="" />
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='Seu Telefone' type="text" name="" id="" />
                </div>
                <div className='flex flex-col gap-4 lg:flex-row'>
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='Ramo Atividade' type="text" name="" id="" />
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='CNPJ' type="text" name="" id="" />
                </div>

                {/* QUANTIDADE E ESTILO DE TECIDO */}
                <div className='flex flex-col gap-4 lg:flex-row'>
                    <input className='border-b-2 border-white outline-0 text-white py-2 lg:w-1/2' placeholder='Quantidade de Peças' type="number" min="1" name="" id="" />
                    <div className='flex flex-col relative lg:w-1/2'>
                        <select className='bg-transparent outline-0 py-2 text-white appearance-none border-0 border-b-2 border-white px-2' required>
                            <option value="" className='bg-gray-800 text-white'>Selecione o Tipo de Tecido</option>
                            <option value="" className='bg-gray-800 text-white'>Malha de algodão</option>
                            <option value="" className='bg-gray-800 text-white'>Malha Fria</option>
                            <option value="" className='bg-gray-800 text-white'>Brim Leve</option>
                        </select>
                        <div className='absolute right-2 top-3 pointer-events-none'>
                            <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className='flex mt-8'>
                    <a className='bg-white text-BlueP uppercase px-6 py-4' href="">Solicitar cotação</a>
                </div>
            </form>
        </>
    );
}