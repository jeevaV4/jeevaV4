import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Project One',
      description: 'A brief description of your first project. Explain what it does and the technologies used.',
      tech: ['React', 'Node.js', 'Tailwind'],
      github: '#',
      live: '#'
    },
    {
      title: 'Project Two',
      description: 'A brief description of your second project. Focus on the problem it solves and your role.',
      tech: ['Python', 'AI Automation', 'API'],
      github: '#',
      live: '#'
    },
    {
      title: 'Project Three',
      description: 'A brief description of your third project. Highlight any challenging features you implemented.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Featured Projects</h2>
          <div className="mt-2 h-1 w-20 bg-blue-500 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-gray-500 transition-colors flex flex-col">
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-700 text-blue-300 text-xs rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-6 py-4 border-t border-gray-700 flex justify-between">
                <a href={project.github} className="text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors">
                  <Github size={16} /> Code
                </a>
                <a href={project.live} className="text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors">
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
