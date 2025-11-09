import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div>
      <div className='font-[font-2] flex items-center justify-center text-white gap-2'>
        <p className='absolute lg:w-[17vw] text-white w-64 lg:right-20 right-0 bottom-28  lg:bottom-72 font-[font1] lg:text-lg text-xs lg:leading-relaxed leading-tight'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
        <div className='lg:border-3 border-2 hover:border-[#D3FD50] border-white lg:h-44 rounded-full flex items-center px-3 lg:px-14 pt-1 uppercase'>
            <Link className='text-[6.5vw] font-[font2] lg:mt-6' to='/projects'>Work</Link>
        </div>
        <div className='lg:border-3 border-2 hover:border-[#D3FD50] border-white  lg:h-44 rounded-full flex items-center px-3 lg:px-14 pt-1 uppercase'>
            <Link className='text-[6.5vw] font-[font2] lg:mt-6' to='/agencies'>Agency</Link>
        </div>
      </div>
    </div>
  )
}

export default HomeBottomText
