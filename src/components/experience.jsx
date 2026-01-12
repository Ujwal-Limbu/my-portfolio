import React from 'react'

function Experience() {
  const experience = [
    { role: 'React-student', company: 'skillshikshya', period: '2026-January - Present' },
    { role: 'Javascript-student', company: 'skillshikshya', period: '2025-November - 2026-January' },
    { role: 'HTML,CSS-student', company: 'skillshikshya', period: '2025-September - November' }
  ]

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experience.map((item, index) => ( 
          <div
            key={index}
            className="relative pl-8 pb-1 border-l-2 border-slate-700 last:pb-0"
          >
            {/* Timeline dot */}
            <div className="absolute -left-2 top-0 w-4 h-4 bg-teal-500 rounded-full border-2 border-slate-900"></div>

            {/* Card */}
            <div className="bg-slate-900 rounded-lg p-5 border border-slate-700 
                            hover:border-teal-500 hover:shadow-lg transition duration-300">
              
              <div className="text-gray-200 mb-1 font-bold text-2xl">
                {item.role}
              </div>

              <div className="text-sm font-bold text-teal-500">
                {item.company}
              </div>

              <div className="text-sm text-gray-400">
                {item.period}
              </div>

            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Experience
