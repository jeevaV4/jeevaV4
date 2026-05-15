const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">About Me</h2>
          <div className="mt-2 h-1 w-20 bg-blue-500 mx-auto rounded"></div>
        </div>

        <div className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed space-y-6">
          <p>
            Hello! I'm V.Christal Jeeva, a passionate Software Engineer and Web Developer.
            I specialize in building modern, responsive web applications and exploring the fascinating world of AI Automation.
          </p>
          <p>
            I enjoy transforming complex problems into elegant, user-friendly solutions.
            Whether it's crafting beautiful frontends, architecting robust backends, or automating tedious workflows,
            I'm always eager to learn and apply new technologies.
          </p>
          <div className="bg-gray-800 p-6 rounded-lg mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Personal Details</h3>
            <ul className="space-y-2">
              <li><span className="font-semibold text-gray-400 w-32 inline-block">Name:</span> V.Christal Jeeva</li>
              <li><span className="font-semibold text-gray-400 w-32 inline-block">Date of Birth:</span> [Add Date of Birth Here]</li>
              <li><span className="font-semibold text-gray-400 w-32 inline-block">Role:</span> Software Engineer</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
