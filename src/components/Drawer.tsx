import { X, ShoppingBag, ChevronRight } from 'lucide-react';
import { DrawerType, CartItem } from '../types';
import { SHOP_ITEMS, COLLECTIONS, JOURNAL_ENTRIES, ShopItem } from '../data';

interface DrawerProps {
  type:             DrawerType;
  cartItems:        CartItem[];
  onClose:          () => void;
  onAddToCart:      (item: ShopItem) => void;
  onRemoveFromCart: (id: string) => void;
  onCheckout:       () => void;
}

const DRAWER_TITLES: Record<Exclude<DrawerType, null>, string> = {
  shop:        'Catalog',
  collections: 'Archive 2026',
  journal:     'Editorial',
  cart:        'Shopping Bag',
};

// ── Shared drawer chrome (header + shell) ────────────────────────────────────
function DrawerShell({
  type,
  onClose,
  children,
  footer,
}: {
  type:     Exclude<DrawerType, null>;
  onClose:  () => void;
  children: React.ReactNode;
  footer?:  React.ReactNode;
}) {
  const title = DRAWER_TITLES[type];

  return (
    <>
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] backdrop-enter"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        className="fixed top-0 right-0 bottom-0 z-50 bg-white border-l border-gray-200 flex flex-col drawer-enter"
        style={{
          width:    'min(var(--drawer-max), 100vw)',
          maxWidth: 'var(--drawer-max)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b border-gray-100 shrink-0"
          style={{ padding: 'var(--drawer-pad)' }}
        >
          <span
            className="font-orbitron font-bold text-black uppercase tracking-[0.12em] text-sm"
          >
            {title}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-black hover:opacity-50 transition-opacity cursor-pointer"
            aria-label="Close drawer"
          >
            <X strokeWidth={1.5} className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto" style={{ padding: 'var(--drawer-pad)' }}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            className="shrink-0 border-t border-gray-100"
            style={{ padding: 'var(--drawer-pad)' }}
          >
            {footer}
          </div>
        )}
      </div>
    </>
  );
}

// ── SHOP drawer ───────────────────────────────────────────────────────────────
function ShopDrawer({
  onClose,
  onAddToCart,
}: {
  onClose:     () => void;
  onAddToCart: (item: ShopItem) => void;
}) {
  return (
    <DrawerShell
      type="shop"
      onClose={onClose}
      footer={
        <p className="font-jakarta text-center uppercase tracking-widest text-gray-400" style={{ fontSize: 'var(--micro)' }}>
          LGPSM © 2026 — FUTURE FORWARD FASHION
        </p>
      }
    >
      <p className="font-jakarta text-gray-500 text-xs uppercase tracking-widest mb-5">
        Featured Garments
      </p>
      <div className="flex flex-col divide-y divide-gray-100">
        {SHOP_ITEMS.map((item) => (
          <div key={item.id} className="py-4 flex items-start justify-between gap-4">
            <div className="flex flex-col gap-0.5 flex-1 min-w-0">
              <span
                className="font-jakarta text-gray-400 uppercase tracking-widest"
                style={{ fontSize: 'var(--micro)' }}
              >
                {item.tag}
              </span>
              <span className="font-jakarta font-semibold text-black text-sm leading-snug">
                {item.title}
              </span>
              <span className="font-jakarta text-black font-medium text-sm">
                ${item.price.toLocaleString()}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onAddToCart(item)}
              className="shrink-0 font-jakarta font-semibold text-[0.7rem] uppercase tracking-widest text-black border border-black px-3 py-1.5 hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              ADD
            </button>
          </div>
        ))}
      </div>
    </DrawerShell>
  );
}

// ── COLLECTIONS drawer ────────────────────────────────────────────────────────
function CollectionsDrawer({ onClose }: { onClose: () => void }) {
  return (
    <DrawerShell
      type="collections"
      onClose={onClose}
      footer={
        <p className="font-jakarta text-center uppercase tracking-widest text-gray-400" style={{ fontSize: 'var(--micro)' }}>
          LGPSM © 2026 — FUTURE FORWARD FASHION
        </p>
      }
    >
      <p className="font-jakarta text-gray-500 text-xs uppercase tracking-widest mb-5">
        Season Lineup
      </p>
      <div className="flex flex-col gap-6">
        {COLLECTIONS.map((col) => (
          <div key={col.id} className="flex flex-col gap-1 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
            <span
              className="font-jakarta text-gray-400 uppercase tracking-widest"
              style={{ fontSize: 'var(--micro)' }}
            >
              {col.series}
            </span>
            <span className="font-orbitron font-bold text-black uppercase tracking-wide text-sm">
              {col.title}
            </span>
            <p className="font-jakarta text-gray-600 text-xs leading-relaxed mt-0.5">
              {col.description}
            </p>
          </div>
        ))}
      </div>
    </DrawerShell>
  );
}

// ── JOURNAL drawer ────────────────────────────────────────────────────────────
function JournalDrawer({ onClose }: { onClose: () => void }) {
  return (
    <DrawerShell
      type="journal"
      onClose={onClose}
      footer={
        <p className="font-jakarta text-center uppercase tracking-widest text-gray-400" style={{ fontSize: 'var(--micro)' }}>
          LGPSM © 2026 — FUTURE FORWARD FASHION
        </p>
      }
    >
      <p className="font-jakarta text-gray-500 text-xs uppercase tracking-widest mb-5">
        Latest Dispatches
      </p>
      <div className="flex flex-col divide-y divide-gray-100">
        {JOURNAL_ENTRIES.map((entry) => (
          <div key={entry.id} className="py-4 flex flex-col gap-1">
            <span
              className="font-jakarta text-gray-400 uppercase tracking-widest"
              style={{ fontSize: 'var(--micro)' }}
            >
              {entry.date}
            </span>
            <span className="font-jakarta font-semibold text-black text-sm leading-snug">
              {entry.title}
            </span>
            <span
              className="font-jakarta text-gray-500 uppercase tracking-widest"
              style={{ fontSize: 'var(--micro)' }}
            >
              {entry.readTime}
            </span>
          </div>
        ))}
      </div>
    </DrawerShell>
  );
}

// ── CART drawer ───────────────────────────────────────────────────────────────
function CartDrawer({
  cartItems,
  onClose,
  onRemoveFromCart,
  onCheckout,
}: {
  cartItems:        CartItem[];
  onClose:          () => void;
  onRemoveFromCart: (id: string) => void;
  onCheckout:       () => void;
}) {
  const isEmpty = cartItems.length === 0;

  return (
    <DrawerShell
      type="cart"
      onClose={onClose}
      footer={
        !isEmpty ? (
          <button
            type="button"
            onClick={onCheckout}
            className="w-full bg-black text-white font-jakarta font-semibold uppercase tracking-[0.18em] text-sm py-4 flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors duration-200 cursor-pointer active:scale-[0.98]"
          >
            CHECKOUT NOW
            <ChevronRight strokeWidth={2} className="w-4 h-4" />
          </button>
        ) : undefined
      }
    >
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <ShoppingBag strokeWidth={1} className="w-10 h-10 text-gray-300" />
          <p className="font-jakarta text-gray-400 text-sm">
            Your shopping bag is empty.
          </p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-gray-100">
          {cartItems.map((item) => (
            <div key={item.id} className="py-4 flex items-start justify-between gap-4">
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <span className="font-jakarta font-semibold text-black text-sm leading-snug">
                  {item.title}
                </span>
                <span className="font-jakarta text-black text-sm">
                  ${item.price.toLocaleString()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemoveFromCart(item.id)}
                className="shrink-0 font-jakarta text-[0.68rem] uppercase tracking-widest text-gray-400 hover:text-black transition-colors duration-200 cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </DrawerShell>
  );
}

// ── Main export: routes to the right sub-drawer ───────────────────────────────
export function Drawer({
  type,
  cartItems,
  onClose,
  onAddToCart,
  onRemoveFromCart,
  onCheckout,
}: DrawerProps) {
  if (!type) return null;

  if (type === 'shop')
    return <ShopDrawer onClose={onClose} onAddToCart={onAddToCart} />;
  if (type === 'collections')
    return <CollectionsDrawer onClose={onClose} />;
  if (type === 'journal')
    return <JournalDrawer onClose={onClose} />;
  if (type === 'cart')
    return (
      <CartDrawer
        cartItems={cartItems}
        onClose={onClose}
        onRemoveFromCart={onRemoveFromCart}
        onCheckout={onCheckout}
      />
    );

  return null;
}
