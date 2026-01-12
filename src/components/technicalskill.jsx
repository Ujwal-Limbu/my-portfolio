import React from 'react'
function Technicalskill() {
         const skills=[
    { name: 'React ', 
      id:1,
      logo:<i className="fa-brands fa-react"></i>},
    { name: 'Editing',
      id:2,
      logo:<i class="fa-regular fa-film"></i>
    },
    { name: 'HTML', 
      id:3,
      logo:<i className="fa-solid fa-code"></i>, 
    },
    { name: 'UI/UX Design', 
      id:4,
      logo:<i className="fa-regular fa-pen"></i>, 
    },
    { name: 'CSS',
      id:5,
      logo:<i className="fa-brands fa-css3"></i>, 
    },
    { name: 'Javascript', 
      id:6,
      logo:<i className="fa-brands fa-square-js"></i>, 
    }
    ]
        return (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((item) => (
            <div className='pl-8 pb-1 border-l-2 border-gray-400'>
               <div key={item.id} className='bg-white rounded-lg p-5 border border-gray-300 hover:border-blue-600 hover:shadow-md transition duration-300'> 
                  <div className="font-medium text-gray-900 mb-1">{item.name}   {item.logo}</div>
                   <div className="text-sm text-gray-500">Proficient</div>
               </div>
            
            </div>
          ))}
          {/* <div className="bg-white p-6 shadow">HTML</div>
          <div className="bg-white p-6 shadow">CSS</div>
          <div className="bg-white p-6 shadow">js</div>
          <div className="bg-white p-6 shadow">react</div> */}
   </div>
        </>
    )
}
export default Technicalskill
