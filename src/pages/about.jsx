import React from 'react'
import pic from "../assets/homeimages/pic.png"
import pic2 from "../assets/homeimages/pic2.png"
import school from "../assets/homeimages/schoolboy.png"
import dmc_img from "../assets/homeimages/dmc.jpg"
function About() {
    return (
        <>
        <div className='flex justify-center  pb-4'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:items-center gap-5 mt-3 w-300'>
            <div className=' flex items-center justify-center lg:justify-center'>
                <div className='w-36 h-36 md:w-40 md:h-40 lg:w-60 lg:h-60 rounded-ful'>
                    <img src={pic2} alt="loding..." className='w-full h-full rounded-full object-cover' />
                </div>
            </div>
            <div className='text-center lg:text-left'> 
                <p className='text-4xl md:text-5xl lg:text-6xl font-bold text-white'>Hi, I'm <span className='text-teal-700'>Ujwal Limbu</span></p>
                <p className='text-sm font-light md:text-2xl lg:text-2xl   mt-3 text-white'> 
                    I am a +2 Science graduate from Damak Multiple Campus, Jhapa.
                    I am from Taplejung District, Nepal and passionate about learning
                    and growing as a web developer.</p>
            </div>
        </div>
        </div>

        {/* schooling */}

    <div className="school flex justify-center text-white py-10">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl w-full">
    
    {/* Text Section */}
    <div className="flex items-center justify-center px-4 ">
      <p className="text-sm text-center md:text-lg lg:text-xl font-light">
        My hometown is Phungling Municipality-9, Taplejung. I completed my SEE in 2023 from Star English Secondary School, 
        Jhapa and my +2 from Damak Multiple Campus, Jhapa in 2025.
      </p>
    </div>

    {/* Image Section */}
    <div className="flex items-center justify-center px-4">
      <div className="w-80 md:w-96 lg:w-full">
        <img 
          src={dmc_img} 
          alt="loading..." 
          className="w-full h-auto object-contain rounded-lg" 
        />
      </div>
    </div>

  </div>
</div>


        </>
    )
}

export default About
