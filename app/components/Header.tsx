export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-semibold tracking-tight text-gray-900">
            InstaClone
          </span>
          <span className="rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 px-2 py-0.5 text-xs font-semibold uppercase text-white">
            LIVE
          </span>
        </div>
        <div className="flex items-center gap-4 text-2xl">
          <button
            type="button"
            aria-label="Open messages"
            className="text-gray-600 transition hover:text-gray-900"
          >
            💬
          </button>
          <button
            type="button"
            aria-label="View notifications"
            className="text-gray-600 transition hover:text-gray-900"
          >
            ❤️
          </button>
        </div>
      </nav>
    </header>
  );
}
