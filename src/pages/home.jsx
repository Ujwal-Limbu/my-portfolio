import React from 'react'
import "../assets/home.css" 
import Button from '../components/button'
import Technicalskill from '../components/technicalskill'
import Experience from '../components/experience'
import Project from '../components/projects'
function Home() {
    return (
        <>
        <section className='home_section bg-slate-900'>
            <div className='info'>
                <div id='myname'>
                    <h1 className='text-[#2d57c9] text-2xl md:text-4xl lg:text-5xl font-bold'>Frontend Developer</h1>
                </div>
                <div id='intro' >
                    <p className='text-white'>Hi, I'm Ujwal Limbu
                    Frontend Developer | React Learner
                    I build clean and interactive web experiences.</p>
                </div>
                <div className='home_btn'>
                    <Button text="More about me"/>
                    <Button id="download" text="Download CV"/>
                </div>
                <div className="location">
                    <div><i className="fa-solid fa-location-dot"></i>kathmandu,Np</div>
                </div>
            </div>
            {/* <div className='side_pic'>
                <div className='img_box'><img src={Mypic} alt="loding.." /></div>
            </div> */}
        </section >
        
        <section className=' p-5  bg-slate-900'>
            <h1 className='font-bold text-2xl md:text-3xl lg:text-4xl py-4 text-white '>Technical Skills</h1>
            <Technicalskill />
        </section>
        <section className='p-5  bg-slate-900'>
            <h1 className='font-bold text-2xl md:text-3xl lg:text-4xl py-4 text-white'><i class="fa-regular fa-briefcase"></i>Experience</h1>
            <Experience/>
        </section>
        <section id="project_section" className='p-5 bg-slate-900'>
           <div className=' mb-3 '>
           <h1 className=' text-2xl md:text-3xl lg:text-4xl text-white font-bold '>Featured Projects</h1>
           <p className='text-1xl md:text-2xl lg:text-2xl text-teal-500'>Here are some of my recent projects that showcase my skills and experience</p>
           </div>
            <Project />
        </section>
        </>
    )
}

export default Home
