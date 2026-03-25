import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Navbar() {
  return (
    <nav className="bg-gray-100 p-3 sticky top-0 z-50 border-b border-white/10 shadow-lg">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <NavLink to="/">
          <img
            src={logo}
            alt="DailyBlog Logo"
            className="w-22 h-auto hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
        </NavLink>
        <ul className="flex gap-8">
          {[
            { label: 'Home',    to: '/' },
            { label: 'Blog',    to: '/blog' },
            { label: 'About',   to: '/about' },
            { label: 'Contact', to: '/contact' },
          ].map(({ label, to }) => (
            <li key={label}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `font-medium transition-all duration-300 border-b-2 pb-1 ${
                    isActive
                      ? 'text-[#1791c8] border-[#1791c8]'
                      : 'text-black border-transparent hover:text-[#1791c8] hover:border-[#1791c8]'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
