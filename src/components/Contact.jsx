import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Get In Touch</h2>
          <div className="mt-2 h-1 w-20 bg-blue-500 mx-auto rounded"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-gray-800 rounded-lg shadow-xl overflow-hidden border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 bg-gray-800">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="text-blue-400 mt-1 mr-4" size={24} />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <a href="mailto:your.email@example.com" className="text-gray-400 hover:text-blue-400 transition-colors">
                      [Your Email Here]
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="text-blue-400 mt-1 mr-4" size={24} />
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-gray-400">[Your Phone Number Here]</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="text-blue-400 mt-1 mr-4" size={24} />
                  <div>
                    <p className="text-white font-medium">Location</p>
                    <p className="text-gray-400">[Your Location Here]</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <p className="text-white font-medium mb-4">Connect with me</p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-blue-600 hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-blue-600 hover:text-white transition-colors">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gray-900/50">
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Email"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Your Message"
                  ></textarea>
                </div>
                <button
                  type="button"
                  className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
