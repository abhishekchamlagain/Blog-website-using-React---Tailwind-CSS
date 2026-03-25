import { Link } from 'react-router-dom'
import Contact from './Contact'
import { posts } from '../data/posts'

export default function Home() {
  // Get latest 3 posts
  const featuredPosts = posts.slice(0, 3)

  return (
    <>
      {/* Hero Section */}
      <header className="relative h-[600px] w-full overflow-hidden border-b">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay muted loop playsInline
        >
          <source src="https://docs.material-tailwind.com/demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-6 py-32 text-center z-20 h-full flex flex-col justify-center items-center">
          <h2 className="text-6xl font-extrabold text-white mb-6">
            Insights for the <span className="text-[#1791c8]">Modern Developer</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-10">
            Discover the latest trends, tips, and tutorials on React, Tailwind CSS, and more.
          </p>
          <Link
            to="/blog"
            className="bg-[#1791c8] hover:bg-[#276581] text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            Start Reading
          </Link>
        </div>
      </header>

      {/* Featured Posts */}
      <main className="flex-grow max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-10">
          Featured <span className="text-[#1791c8]">Posts</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredPosts.map((post) => (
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

      {/* Contact Section */}
      <Contact />
    </>
  )
}
