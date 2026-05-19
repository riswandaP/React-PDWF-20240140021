function Skills() {
  const skillCategories = [
    {
      category: 'Bahasa Pemrograman',
      skills: [
        { name: 'Python', level: 75 },
        { name: 'Java', level: 70 },
        { name: 'JavaScript', level: 65 },
        { name: 'PHP', level: 60 },
        { name: 'C++', level: 55 },
      ],
    },
    {
      category: 'Web Development',
      skills: [
        { name: 'HTML & CSS', level: 80 },
        { name: 'React.js', level: 60 },
        { name: 'Tailwind CSS', level: 65 },
        { name: 'Bootstrap', level: 70 },
        { name: 'Laravel', level: 50 },
      ],
    },
    {
      category: 'Tools & Lainnya',
      skills: [
        { name: 'Git & GitHub', level: 70 },
        { name: 'MySQL', level: 65 },
        { name: 'VS Code', level: 85 },
        { name: 'Figma', level: 55 },
        { name: 'Linux Dasar', level: 50 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 px-6 bg-netflix-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="font-body text-netflix-red text-sm tracking-widest uppercase mb-2">— My Skills</p>
          <h2 className="font-sans text-5xl text-white tracking-widest">KEMAMPUAN</h2>
          <div className="w-16 h-1 bg-netflix-red mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat) => (
            <div
              key={cat.category}
              className="bg-netflix-card border border-gray-800 rounded-lg p-6 hover:border-netflix-red transition-colors duration-300"
            >
              <h3 className="font-body text-white font-semibold text-base mb-6 pb-3 border-b border-gray-700">
                {cat.category}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-body text-gray-300 text-sm">{skill.name}</span>
                      <span className="font-body text-netflix-red text-xs font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5">
                      <div
                        className="bg-netflix-red h-1.5 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
