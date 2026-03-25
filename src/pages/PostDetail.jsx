import { useParams, Link } from 'react-router-dom'
import { posts } from '../data/posts'

export default function PostDetail() {
  const { id } = useParams()
  const post = posts.find((p) => p.id === parseInt(id))

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">Post Not Found</h1>
        <p className="text-gray-500 mb-8 max-w-md">Sorry, but the post you are looking for doesn't exist or has been removed.</p>
        <Link to="/blog" className="bg-[#1791c8] text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all">
          Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex-grow pt-24 pb-20 px-6">
        <article className="max-w-4xl mx-auto">
          {/* Category & Date */}
          <div className="flex items-center gap-4 mb-6">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase ${post.badge.replace('text-', 'bg-').replace('600', '100')} ${post.badge}`}>
              {post.category}
            </span>
            <span className="text-gray-400 text-sm">{post.date || 'March 25, 2024'}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-8">
            {post.title}
          </h1>

          {/* Author info */}
          <div className="flex items-center gap-4 mb-12 pb-12 border-b border-gray-100">
            <div className="w-12 h-12 rounded-full bg-[#1791c8]/20 flex items-center justify-center text-xl">
              👨‍💻
            </div>
            <div>
              <p className="font-bold text-gray-800">{post.author || 'Abhishek Chamlagain'}</p>
              <p className="text-sm text-gray-500">Technical Writer & Developer</p>
            </div>
          </div>

          {/* Featured Image Placeholder */}
          <div className={`w-full h-[400px] ${post.bg} rounded-3xl mb-12 flex items-center justify-center overflow-hidden shadow-inner`}>
             <span className={`${post.textColor} text-5xl font-extrabold opacity-50 select-none`}>
               {post.label}
             </span>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6">
            {post.content ? (
              post.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  {paragraph.trim()}
                </p>
              ))
            ) : (
              <p>Content for this post is coming soon...</p>
            )}
          </div>

          {/* Back Button */}
          <div className="mt-16 pt-12 border-t border-gray-100">
            <Link to="/blog" className="text-[#1791c8] font-bold text-lg hover:underline flex items-center gap-2">
              ← Back to all posts
            </Link>
          </div>
        </article>
      </main>
    </div>
  )
}
