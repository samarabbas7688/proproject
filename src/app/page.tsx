'use client'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden relative">

      {/* Neon Floating Orbs */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 right-10 w-[30rem] h-[30rem] bg-pink-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-10 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-black animate-rgb tracking-wide">
            Samar Abbas Shah
          </h1>
          <ul className="hidden md:flex gap-10 text-xl font-bold">
            <li><a href="#home" className="hover:text-cyan-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-pink-400 transition">About</a></li>
            <li><a href="#skills" className="hover:text-purple-400 transition">Skills</a></li>
            <li><a href="#projects" className="hover:text-green-400 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-yellow-400 transition">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center gap-12 px-6 pt-32">
        <h2 className="text-7xl md:text-9xl font-black animate-rgb drop-shadow-2xl">
          Samar Abbas Shah
        </h2>
        <p className="text-2xl md:text-3xl text-gray-300 max-w-4xl leading-relaxed">
          🚀 AI Automation Architect • Full-Stack Web Developer • Digital Innovator
        </p>

        <div className="flex gap-10 mt-8 flex-wrap justify-center">
          <button className="px-12 py-6 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-black font-black text-xl shadow-2xl hover:scale-110 transition animate-glow">
            View Portfolio
          </button>
          <button className="px-12 py-6 rounded-full bg-gradient-to-r from-pink-400 via-rose-500 to-purple-500 text-black font-black text-xl shadow-2xl hover:scale-110 transition animate-glow">
            Hire Me
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-transparent to-black">
        <h3 className="text-6xl md:text-7xl font-black animate-rgb mb-12">
          About Me
        </h3>
        <p className="max-w-5xl text-2xl md:text-3xl text-gray-300 leading-relaxed glass p-12 rounded-3xl shadow-2xl">
          I am <span className="animate-rgb font-black">Samar Abbas Shah</span>, a world-class
          <span className="animate-rgb font-black"> AI Automation Expert</span> and
          <span className="animate-rgb font-black"> Full-Stack Web Developer</span>.
          I build intelligent automation systems, SaaS platforms, AI agents, chatbots, and
          high-performance web applications using
          <span className="font-black"> Next.js, Tailwind CSS, and TypeScript</span>.
          My mission is to automate businesses, scale startups, and design futuristic digital experiences.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
        <h3 className="text-6xl md:text-7xl font-black animate-rgb mb-14">
          Elite Skills
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-6xl w-full">
          {[
            "AI Automation",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "API Integrations",
            "Web Automation",
            "AI Agents & Chatbots",
            "SaaS Development",
            "Workflow Automation",
          ].map((skill) => (
            <div
              key={skill}
              className="p-12 rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-black font-black text-2xl shadow-2xl hover:scale-110 transition animate-glow"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex flex-col justify-center items-center px-6 bg-gradient-to-b from-black to-gray-900 text-center">
        <h3 className="text-6xl md:text-7xl font-black animate-rgb mb-14">
          Flagship Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 max-w-6xl w-full">
          {[
            {
              title: "AI Chatbot Platform",
              desc: "Multi-agent AI system with automation workflows, memory, and business integrations.",
            },
            {
              title: "Automation Command Center",
              desc: "Enterprise dashboard to control bots, agents, APIs, and workflows in real time.",
            },
            {
              title: "SaaS AI Platform",
              desc: "High-performance SaaS with authentication, billing, AI tools, and automation engines.",
            },
          ].map((project) => (
            <div
              key={project.title}
              className="glass p-12 rounded-3xl shadow-2xl hover:scale-105 transition"
            >
              <h4 className="text-3xl font-black animate-rgb mb-6">
                {project.title}
              </h4>
              <p className="text-gray-300 text-xl leading-relaxed">
                {project.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
        <h3 className="text-6xl md:text-7xl font-black animate-rgb mb-12">
          Let’s Work Together
        </h3>
        <p className="text-2xl md:text-3xl text-gray-300 mb-14 max-w-4xl">
          Ready to automate your business or build a next-generation web platform?
          Let’s create something legendary.
        </p>

        <div className="flex gap-10 flex-wrap justify-center">
          <div className="px-12 py-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-black font-black text-xl shadow-2xl hover:scale-110 transition animate-glow">
            WhatsApp: 0300 8977030
          </div>
          <div className="px-12 py-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-black text-xl shadow-2xl hover:scale-110 transition animate-glow">
            Email: samarfamily788@gmail.com
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-400 bg-black text-xl border-t border-white/10">
        © {new Date().getFullYear()}{" "}
        <span className="animate-rgb font-black">Samar Abbas Shah</span>. All rights reserved.
      </footer>

    </main>
  )
}
