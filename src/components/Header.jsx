import { Menu, Search } from 'lucide-react';

/**
 * Header – fixed top navigation bar.
 * Stateless / presentational only.
 */
export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md flex justify-between items-center px-6 h-16">
      {/* Brand */}
      <div className="flex items-center gap-4">
        <button
          aria-label="Open menu"
          className="text-on-surface hover:opacity-80 transition-opacity active:scale-95 duration-200"
        >
          <Menu size={24} strokeWidth={1.5} />
        </button>
        <h1 className="text-xl font-bold tracking-[0.2em] text-on-surface font-headline uppercase">
          DON PAPA
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button
          aria-label="Search"
          className="text-on-surface hover:opacity-80 transition-opacity active:scale-95 duration-200"
        >
          <Search size={24} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
