function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900 p-5">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-400 to-red-500 text-white px-10 py-16 text-center">
          <h1 className="text-5xl font-bold mb-3">Ekarika Nsemeke</h1>
          <p className="text-xl mb-6 opacity-95">
            Technical Support Engineer | Full-Stack Developer | Blockchain
            Developer
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-6">
            <a
              href="mailto:hamatthan@gmail.com"
              className="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:-translate-y-1"
            >
              📧 Email
            </a>
            <a
              href="https://github.com/pope-h"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:-translate-y-1"
            >
              💻 GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ekarika-nsemeke"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:-translate-y-1"
            >
              🔗 LinkedIn
            </a>
            <a
              href="https://craftlinkhq.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:-translate-y-1"
            >
              🔨 CraftLink
            </a>
            <a
              href="https://aetherpool.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:-translate-y-1"
            >
              ⚡ AetherPool
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="px-10 py-12">
          {/* About Me */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-gradient-to-r from-pink-400 to-red-500 inline-block">
              About Me
            </h2>
            <p className="text-gray-700 leading-relaxed">
              I&apos;m a versatile technical professional with a strong
              foundation in software development, technical support,
              zero-knowledge protocol, and blockchain technologies. Currently
              working as a Lisk DevRel Ambassador, I combine hands-on
              development experience with a deep understanding of user needs and
              system troubleshooting.
            </p>
          </div>

          {/* Why Appwrite - Highlighted Section */}
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 border-l-4 border-purple-600 rounded-lg p-8 my-8">
            <h2 className="text-3xl font-bold text-purple-600 mb-5">
              Why Appwrite
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed">
              Appwrite represents everything I&apos;m passionate about in modern
              development: building developer-first tools that eliminate
              complexity and empower creators. Having spent the past two years
              providing technical support while developing full-stack
              applications, I&apos;ve experienced firsthand the friction that
              developers face with traditional backend services. Appwrite&apos;s
              open-source approach to creating a unified backend platform
              resonates deeply with my belief that great developer tools should
              be accessible, well-documented, and community-driven. I&apos;m
              particularly drawn to Appwrite&apos;s mission of simplifying
              backend development while maintaining flexibility, and I&apos;m
              excited about the opportunity to contribute to a platform
              that&apos;s democratizing app development for developers
              worldwide. The combination of technical support and development in
              my background positions me uniquely to understand both the
              developer experience and the technical challenges that need
              solving.
            </p>
          </div>

          {/* Key Experience */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-gradient-to-r from-pink-400 to-red-500 inline-block">
              Key Experience
            </h2>

            <div className="bg-gray-50 p-6 rounded-lg mb-6 hover:translate-x-2 transition-transform">
              <h3 className="text-xl font-bold text-purple-600 mb-1">Lisk</h3>
              <div className="font-semibold text-gray-600 mb-1">
                DevRel Ambassador
              </div>
              <div className="text-gray-500 text-sm mb-3">
                January 2024 - Present
              </div>
              <p className="text-gray-700">
                Actively promoting blockchain technology, providing community
                support, and contributing to developer education. Previously
                served as a technical mentor at Web3Bridge, conducting training
                sessions for junior developers.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg hover:translate-x-2 transition-transform">
              <h3 className="text-xl font-bold text-purple-600 mb-1">
                ALX Africa
              </h3>
              <div className="font-semibold text-gray-600 mb-1">
                Software Engineer (learning program)
              </div>
              <div className="text-gray-500 text-sm mb-3">
                September 2022 - November 2023
              </div>
              <p className="text-gray-700">
                Developed full-stack applications, provided technical support,
                managed databases, and implemented RESTful APIs while handling
                server administration.
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-gradient-to-r from-pink-400 to-red-500 inline-block">
              Technical Skills
            </h2>
            <div className="flex flex-wrap gap-3 mt-4">
              {[
                "Python",
                "JavaScript",
                "React",
                "Flask",
                "REST APIs",
                "MongoDB",
                "MySQL",
                "Linux",
                "Nginx",
                "Git/GitHub",
                "Solidity",
                "Web3",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-full text-sm hover:scale-105 transition-transform"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Notable Projects */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-purple-600 mb-5 pb-3 border-b-4 border-gradient-to-r from-pink-400 to-red-500 inline-block">
              Notable Projects
            </h2>

            <div className="bg-gray-50 p-6 rounded-lg mb-6 hover:translate-x-2 transition-transform">
              <h3 className="text-xl font-bold text-purple-600 mb-2">
                CraftLink HQ
              </h3>
              <p className="text-gray-700 mb-3">
                Deeply involved in building a comprehensive platform connecting
                artisans and customers. Contributed to full-stack development
                with focus on user experience and scalable architecture.
              </p>
              <a
                href="https://craftlinkhq.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-800 font-medium"
              >
                View Project →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6 hover:translate-x-2 transition-transform">
              <h3 className="text-xl font-bold text-purple-600 mb-2">
                AetherPool
              </h3>
              <p className="text-gray-700 mb-3">
                Personally built a complete blockchain application from the
                ground up. Demonstrates expertise in Web3 technologies, smart
                contract integration, and modern frontend development.
              </p>
              <a
                href="https://aetherpool.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-800 font-medium"
              >
                View Project →
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg hover:translate-x-2 transition-transform">
              <h3 className="text-xl font-bold text-purple-600 mb-2">
                Furte E-commerce Platform
              </h3>
              <p className="text-gray-700 mb-3">
                Full-stack e-commerce solution with ongoing technical support
                and maintenance. Built with modern web technologies focusing on
                user experience and performance.
              </p>
              <a
                href="https://furte.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-800 font-medium"
              >
                View Project →
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-10 py-8 text-center text-gray-600 border-t border-gray-200">
          <p>📍 Lagos, Nigeria | Built with ❤️ for Appwrite</p>
          <p className="mt-2 text-sm">
            Ready to contribute to making backend development simpler for
            everyone
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
