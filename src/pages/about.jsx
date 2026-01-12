import React from 'react'
import pic from "../assets/homeimages/pic.png"
import pic2 from "../assets/homeimages/pic2.png"
import school from "../assets/homeimages/schoolboy.png"
function About() {
    return (
        <>
        <div className='flex justify-center'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:items-center gap-0 mt-3 w-300'>
            <div className=' flex items-center justify-center lg:justify-center'>
                <div className='w-36 h-36 md:w-40 md:h-40 lg:w-60 lg:h-60 rounded-ful'>
                    <img src={pic2} alt="loding..." className='w-full h-full rounded-full object-cover' />
                </div>
            </div>
            <div className='text-center lg:text-left lg:justify-start lg:items-center'> 
                <p className='text-4xl md:text-5xl lg:text-6xl font-bold text-white'>Hi, I'm <span className='text-teal-700'>Ujwal Limbu</span></p>
                <p className='text-sm font-medium md:text-2xl lg:text-2xl   mt-3 text-white'> 
                    I am a +2 Science graduate from Damak Multiple Campus, Jhapa.
                    I am from Taplejung District, Nepal and passionate about learning
                    and growing as a web developer.</p>
            </div>
        </div>
        </div>
         <div className='school flex justify-center text-white'>
            <div className='grid grid-cols-2 gap-0 mt-5 grid-rows-1 h-70 lg:h-100'>
            <div className='  flex items-center'> <p className='text-sm font-medium md:text-2xl lg:text-2xl w-96'>
My hometown is Phungling Municipality-9,Taplejung.I have done my SEE in 2023 from Star English Sec. 
School,Jhapa and done my +2 from Damak Multiple Campus,Jhapa in 2025. </p>
</div>
            <div  className=' flex items-start  justify-center lg:justify-start'>
                <img src={school} alt="loading.."  className='h-60  lg:h-80 object-fillss'/>
            </div>
            </div>
        </div>
        </>
    )
}

export default About
