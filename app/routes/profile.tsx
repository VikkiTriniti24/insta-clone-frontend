import { NavLink, Outlet } from 'react-router';

const linkBase =
  'flex-1 text-center py-3 text-xs font-semibold uppercase tracking-wide transition-colors';

export default function ProfileLayout() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-4">
      <div className="flex items-center gap-6 pb-6">
        <div className="h-24 w-24 rounded-full border-4 border-pink-500/30 bg-gradient-to-tr from-pink-500 to-yellow-400 p-1">
          <div className="h-full w-full rounded-full bg-white p-1">
            <div className="h-full w-full rounded-full bg-gray-200" />
          </div>
        </div>
        <div className="flex flex-1 justify-around text-center text-sm">
          <div>
            <p className="text-lg font-bold text-gray-900">230</p>
            <p className="text-gray-500">Posts</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">12K</p>
            <p className="text-gray-500">Followers</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">980</p>
            <p className="text-gray-500">Following</p>
          </div>
        </div>
      </div>
      <div className="mb-4 rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex">
          <NavLink
            to="/profile/posts/grid"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-400'}`
            }
          >
            Posts
          </NavLink>
          <NavLink
            to="/profile/reels/grid"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-400'}`
            }
          >
            Reels
          </NavLink>
          <NavLink
            to="/profile/tagged/grid"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-400'}`
            }
          >
            Tagged
          </NavLink>
        </div>
      </div>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
