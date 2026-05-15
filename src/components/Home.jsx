const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">
          Hi, I'm <span className="text-blue-500">V.Christal Jeeva</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
          Software Engineer | Web Developer | AI Automation Enthusiast
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="#projects"
            className="px-8 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-transparent border border-gray-600 text-white rounded-md font-medium hover:border-gray-400 transition-colors"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
