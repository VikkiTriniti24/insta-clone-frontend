import { NavLink, Link } from 'react-router';

export function BottomNav() {
  return (
    <footer className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-xl grid-cols-5 font-medium text-gray-500">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `inline-flex flex-col items-center justify-center px-5 text-xl ${
              isActive ? 'text-black' : 'hover:text-gray-900'
            }`
          }
          aria-label="Home"
        >
          🏠
        </NavLink>
        <button
          type="button"
          className="inline-flex flex-col items-center justify-center px-5 text-xl hover:text-gray-900"
          aria-label="Search"
        >
          🔍
        </button>
        <NavLink
          to="/create"
          className={({ isActive }) =>
            `inline-flex flex-col items-center justify-center px-5 text-2xl ${
              isActive ? 'text-black' : 'hover:text-gray-900'
            }`
          }
          aria-label="Create post"
        >
          ➕
        </NavLink>
        <Link
          to="/"
          className="inline-flex flex-col items-center justify-center px-5 text-sm uppercase tracking-wide hover:text-gray-900"
          aria-label="Reels"
        >
          Reels
        </Link>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `inline-flex flex-col items-center justify-center px-5 text-xl ${
              isActive ? 'text-black' : 'hover:text-gray-900'
            }`
          }
          aria-label="Profile"
        >
          👤
        </NavLink>
      </div>
    </footer>
  );
}
