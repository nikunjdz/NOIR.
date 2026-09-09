import { ShoppingBag } from 'lucide-react';
import { DrawerType } from '../types';

interface HeaderProps {
  onOpenDrawer: (type: DrawerType) => void;
  cartCount:    number;
}

export function Header({ onOpenDrawer, cartCount }: HeaderProps) {
  return (
    <header
      id="lgpsm-header"
      className="relative z-20 w-full flex items-center justify-between"
      style={{
        paddingInline: 'var(--pad-x)',
        paddingTop:    'var(--header-pt)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      {/* ── Logo ──────────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={() => {}}                        /* closes any drawer via App */
        className="font-orbitron font-black text-black tracking-[0.15em] hover:opacity-80 transition-opacity duration-200 cursor-pointer flex items-start gap-0.5 select-none"
        style={{ fontSize: 'var(--logo)' }}
        aria-label="LGPSM — home"
      >
        LGPSM
        <sup
          className="-mt-0.5 ml-0.5 font-orbitron font-black text-black"
          style={{ fontSize: 'var(--logo-deg)' }}
        >
          ˚
        </sup>
      </button>

      {/* ── Nav ───────────────────────────────────────────────────── */}
      <nav
        className="flex items-center"
        style={{ gap: 'var(--gap-nav)' }}
        aria-label="Primary navigation"
      >
        {(['SHOP', 'COLLECTIONS', 'JOURNAL'] as const).map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => onOpenDrawer(label.toLowerCase() as DrawerType)}
            className="font-jakarta font-medium uppercase text-black hover:opacity-50 transition-opacity duration-200 cursor-pointer tracking-[0.2em]"
            style={{ fontSize: 'var(--nav)' }}
          >
            {label}
          </button>
        ))}

        {/* Divider */}
        <span className="text-gray-300 select-none" style={{ fontSize: 'var(--nav)' }}>|</span>

        {/* Cart icon */}
        <button
          type="button"
          onClick={() => onOpenDrawer('cart')}
          className="relative text-black hover:opacity-50 transition-opacity duration-200 cursor-pointer"
          aria-label={`Shopping bag — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
        >
          <ShoppingBag
            strokeWidth={1.5}
            style={{ width: 'var(--icon)', height: 'var(--icon)' }}
          />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-black text-white flex items-center justify-center font-jakarta font-bold text-[0.55rem] leading-none">
              {cartCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
