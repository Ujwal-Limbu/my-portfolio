import React from 'react'

function Technicalskill() {
  const skills = [
    { name: 'React', id: 1, logo: <i className="fa-brands fa-react"></i> },
    { name: 'Editing', id: 2, logo: <i className="fa-regular fa-film"></i> },
    { name: 'HTML', id: 3, logo: <i className="fa-solid fa-code"></i> },
    { name: 'UI/UX Design', id: 4, logo: <i className="fa-regular fa-pen"></i> },
    { name: 'CSS', id: 5, logo: <i className="fa-brands fa-css3"></i> },
    { name: 'Javascript', id: 6, logo: <i className="fa-brands fa-square-js"></i> },
  ]

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((item) => (
          <div key={item.id} className="pl-8 pb-1 border-l-2 border-slate-700">
            
            <div className="bg-slate-900 rounded-lg p-5 border border-slate-700 
                            hover:border-teal-500 hover:shadow-lg transition duration-300">
              
              <div className="font-medium text-gray-200 mb-1 flex items-center gap-2">
                <span className="text-teal-500">{item.logo}</span>
                {item.name}
              </div>
              
              <div className="text-sm text-gray-400">
                Proficient
              </div>

            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Technicalskill
