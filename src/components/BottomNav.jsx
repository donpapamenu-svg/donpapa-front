import { UtensilsCrossed } from 'lucide-react';

/**
 * BottomNav – floating circular "Menú" button fixed to the bottom.
 */
export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-center items-center pb-10 pt-4 bg-background/95 backdrop-blur-md">
      <button
        aria-label="Menu"
        className="flex flex-col items-center justify-center bg-primary text-white w-20 h-20 rounded-full shadow-[0_0_20px_rgba(227,30,36,0.3)] transition-all active:scale-90 cursor-pointer hover:shadow-[0_0_32px_rgba(227,30,36,0.5)]"
      >
        <UtensilsCrossed size={28} strokeWidth={1.5} />
        <span className="font-label text-[8px] font-bold uppercase tracking-widest mt-1">
          Menu
        </span>
      </button>
    </nav>
  );
}
