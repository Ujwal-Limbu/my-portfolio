import React from 'react'
import Spotify from "../assets/projectimages/spotify.png"
import glow from "../assets/projectimages/glow.png"
import skillshikshya from "../assets/projectimages/skillshikshya.png"
import timer from "../assets/projectimages/timer.png"
import todolist from "../assets/projectimages/todolist.png"
import tictactoe from "../assets/projectimages/tictactoe.png"
function Projects() {
    const projects=[
          { 
            id:2,
      title: 'Spotify', 
      category: 'Frontend', 
      tech: 'HTMl,CSS and JAVASCRIPT',
      image: Spotify,
       url: "https://skincaresan.netlify.app",
      },
    { 
        id:2,
      title: 'Skillshikshya', 
      category: 'Frontend', 
      tech: 'HTML and CSS',
      image: skillshikshya,
       url: "https://skincaresan.netlify.app",
    },
    { 
        id:3,
      title: 'Glow', 
      category: 'Frontend', 
      tech: 'HTML and CSS',
      image: glow,
      url: "https://skincaresan.netlify.app",
    },
    { 
        id:4,
      title: 'to-do list', 
      category: 'Frontend', 
      tech: 'HTMl,CSS and JAVASCRIPT',
      image: todolist,
       url: "https://skincaresan.netlify.app",
    },
    {
        id:5,
      title: 'Timer', 
      category: 'Frontend', 
      tech: 'HTMl,CSS and JAVASCRIPT',
      image: timer,
       url: "https://skincaresan.netlify.app",
      },
      {
        id:6,
      title: 'Tic-Tac-Toe', 
      category: 'Frontend', 
      tech: 'HTMl,CSS and JAVASCRIPT',
      image: tictactoe,
       url: "/"
      },
    ]
    return (
        <>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {projects.map((item)=>(
                 <div key={item.id}>
                    <div className='relative overflow-hidden rounded-xl mb-4 aspect-video group'>
                        <a href={item.url} ><img src={item.image} alt="" className="w-full h-full object-cover brightness-75 group-hover:brightness-95 transition duration-500 "/></a>
                    </div>
                    <div>
                        <p className='text-sm text-blue-500 font-medium'>{item.category}</p>
                        <p className='text-lg text-gray-600 font-bold'>{item.title}</p>
                        <p className='text-sm text-gray-400 '>{item.tech}</p>
                    </div>
                    </div>
                ))}
        </div>
        </>
    )
}

export default Projects
