import { useState } from 'react'
import { Link } from 'react-router-dom'
import { posts, categories, categoryColors } from '../data/posts'

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory)

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          The <span className="text-[#1791c8]">Blog</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Tutorials and deep-dives on React, JavaScript, WordPress, AI, ML, and Data Science.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeCategory === cat
                ? categoryColors[cat]
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((post) => (
          <article key={post.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border">
            <Link 
              to={`/post/${post.id}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block group"
            >
              <div className={`h-48 ${post.bg} flex items-center justify-center`}>
                <span className={`${post.textColor} font-bold text-lg`}>{post.label}</span>
              </div>
              <div className="p-6">
                <span className={`text-sm font-semibold uppercase ${post.badge}`}>{post.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-[#1791c8] transition-colors">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <span className="text-[#1791c8] font-bold hover:underline">Read More →</span>
              </div>
            </Link>
          </article>
        ))}
      </div>

    </main>
  )
}