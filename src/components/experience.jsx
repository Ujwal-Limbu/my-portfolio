import React from 'react'

function Experience() {
const experience = [
    { role: 'React-student', company: 'skillshikshya', period: '2026-January - Present' },
    { role: 'Javascript-student', company: 'skillshikshya', period: '2025-november - 2026-January' },
    { role: 'HTML,CSS-student', company: 'skillshikshya', period: ' 2025-Septermber-November' }
  ];

    return (
     <>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experience.map((item) => ( 
            <div className='relative pl-8 pb-1 border-l-2 border-gray-400 last:pb-0'>
                <div className='absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full border-3 border-white'> </div>
               <div key={item.id} className='bg-white rounded-lg p-5 border border-gray-300 hover:border-blue-600 hover:shadow-md transition duration-300'> 
                  <div className=" text-gray-900 mb-1 font-bold text-2xl ">{item.role}</div>
                  <div className="text-sm font-bold text-[#1d4ed8] ">{item.company}</div>
                  <div className="text-sm text-gray-500">{item.period}</div>
               </div>
            </div>
          ))}
   </div>
     </>   
    )
}

export default Experience
