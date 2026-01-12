import React from 'react'

function Button({text,id,type}) {
    return (
        <>
         <button type={type} className='bg-[#2d57c9] text-white'> { id==="download"  && <i class="fa-regular fa-download"></i>}{text}</button>
        </>
    )
}

export default Button
