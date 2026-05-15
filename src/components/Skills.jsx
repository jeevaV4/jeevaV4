const Skills = () => {
  const skillsList = [
    { name: 'HTML', category: 'Frontend' },
    { name: 'CSS', category: 'Frontend' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Python', category: 'Backend/AI' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'AI Automation', category: 'Specialty' },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">My Skills</h2>
          <div className="mt-2 h-1 w-20 bg-blue-500 mx-auto rounded"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skillsList.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800 border border-gray-700 rounded-lg px-6 py-4 flex flex-col items-center hover:bg-gray-700 transition-colors w-40"
            >
              <span className="text-white font-medium text-lg">{skill.name}</span>
              <span className="text-gray-400 text-sm mt-1">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
