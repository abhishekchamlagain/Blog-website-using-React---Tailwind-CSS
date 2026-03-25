import { Link } from 'react-router-dom'

export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          About <span className="text-[#1791c8]">Me</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Full-Stack Developer, AI/ML Enthusiast, and Technical Writer based in Kathmandu, Nepal.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl shadow-md border p-10 flex flex-col md:flex-row items-center gap-10 mb-16">
        <div className="w-36 h-36 rounded-full bg-[#1791c8]/20 flex items-center justify-center shrink-0">
          <span className="text-5xl">👨‍💻</span>
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Abhishek Chamlagain</h2>
          <p className="text-[#1791c8] font-semibold mb-4">Full-Stack Developer · AI/ML Explorer · WordPress Expert</p>
          <p className="text-gray-600 leading-relaxed">
            I'm passionate about building intelligent, performant web applications and sharing what I learn along the way.
            DailyBlog is my space to document everything, from React and JavaScript tips to deep dives into
            AI, Machine Learning, Data Science, and dynamic WordPress development.
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-16">
        <h3 className="text-2xl font-extrabold text-gray-800 mb-6">
          Tech <span className="text-[#1791c8]">Stack</span>
        </h3>
        <div className="flex flex-wrap gap-3">

          {/* Frontend */}
          {['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3'].map((skill) => (
            <span key={skill} className="bg-blue-50 text-[#1791c8] font-semibold px-4 py-2 rounded-full text-sm border border-[#1791c8]/30 hover:bg-[#1791c8] hover:text-white transition-all duration-300 cursor-default">
              {skill}
            </span>
          ))}

          {/* Backend */}
          {['Node.js', 'Express.js', 'REST APIs', 'PHP', 'MySQL'].map((skill) => (
            <span key={skill} className="bg-green-50 text-green-600 font-semibold px-4 py-2 rounded-full text-sm border border-green-200 hover:bg-green-600 hover:text-white transition-all duration-300 cursor-default">
              {skill}
            </span>
          ))}

          {/* WordPress */}
          {['WordPress', 'Dynamic WordPress', 'WP REST API', 'ACF', 'WooCommerce'].map((skill) => (
            <span key={skill} className="bg-indigo-50 text-indigo-600 font-semibold px-4 py-2 rounded-full text-sm border border-indigo-200 hover:bg-indigo-600 hover:text-white transition-all duration-300 cursor-default">
              {skill}
            </span>
          ))}

          {/* AI / ML / Data Science */}
          {['Python', 'Machine Learning', 'Deep Learning', 'Data Science', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow'].map((skill) => (
            <span key={skill} className="bg-purple-50 text-purple-600 font-semibold px-4 py-2 rounded-full text-sm border border-purple-200 hover:bg-purple-600 hover:text-white transition-all duration-300 cursor-default">
              {skill}
            </span>
          ))}

          {/* Tools */}
          {['Git', 'GitHub', 'VS Code', 'Figma'].map((skill) => (
            <span key={skill} className="bg-gray-100 text-gray-600 font-semibold px-4 py-2 rounded-full text-sm border border-gray-200 hover:bg-gray-600 hover:text-white transition-all duration-300 cursor-default">
              {skill}
            </span>
          ))}

        </div>

        {/* Color Legend */}
        <div className="flex flex-wrap gap-4 mt-6 text-xs text-gray-500">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#1791c8] inline-block"/>Frontend</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500 inline-block"/>Backend</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"/>WordPress</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-purple-500 inline-block"/>AI / ML / Data Science</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-gray-500 inline-block"/>Tools</span>
        </div>
      </div>

      {/* What I do */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { icon: '✍️', title: 'Writing', desc: 'In-depth tutorials on React, JavaScript, WordPress, AI, ML, and Data Science.' },
          { icon: '🤖', title: 'AI & ML', desc: 'Exploring machine learning models, data pipelines, and intelligent web apps.' },
          { icon: '🌐', title: 'WordPress', desc: 'Building dynamic, headless, and REST API-powered WordPress solutions.' },
          { icon: '🛠️', title: 'Building', desc: 'Crafting performant, accessible, and beautiful full-stack web interfaces.' },
          { icon: '📊', title: 'Data Science', desc: 'Turning raw data into actionable insights using Python and modern tools.' },
          { icon: '🌍', title: 'Sharing', desc: 'Open-source contributions and community knowledge sharing.' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="text-4xl mb-4">{icon}</div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">{title}</h4>
            <p className="text-gray-500 text-sm">{desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-gray-500 mb-4">Want to get in touch or collaborate?</p>
        <Link
          to="/contact"
          className="bg-[#1791c8] hover:bg-[#276581] text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-xl"
        >
          Contact Me
        </Link>
      </div>

    </main>
  )
}