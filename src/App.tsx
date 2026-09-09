import { useState, useCallback, useEffect } from 'react';
import Lenis from 'lenis';
import { DrawerType, ToastMessage, CartItem } from './types';
import { ShopItem, BG_IMAGE_1 } from './data';

import { ImageRevealBackground } from './components/ImageRevealBackground';
import { Header }  from './components/Header';
import { Hero }    from './components/Hero';
import { Drawer }  from './components/Drawer';
import { ToastContainer } from './components/Toast';

export default function App() {
  const [drawerOpen,  setDrawerOpen]  = useState<DrawerType | null>(null);
  const [cartItems,   setCartItems]   = useState<CartItem[]>([]);
  const [toasts,      setToasts]      = useState<ToastMessage[]>([]);

  // ── Lenis smooth scroll ────────────────────────────────────────────────
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    const lenis = new Lenis(
      isTouch
        ? { duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 3), touchMultiplier: 1.8 }
        : { duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true, wheelMultiplier: 1.1 }
    );

    (window as any).__lenis = lenis;
    let rafId: number;
    const raf = (t: number) => { lenis.raf(t); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);

    return () => { cancelAnimationFrame(rafId); lenis.destroy(); delete (window as any).__lenis; };
  }, []);

  // ── Toast ──────────────────────────────────────────────────────────────
  const showToast = useCallback((text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  // ── Drawer ─────────────────────────────────────────────────────────────
  const openDrawer  = useCallback((type: DrawerType) => setDrawerOpen(type), []);
  const closeDrawer = useCallback(() => setDrawerOpen(null), []);

  // ── Cart ───────────────────────────────────────────────────────────────
  const addToCart = useCallback((item: ShopItem) => {
    setCartItems((prev) => {
      if (prev.find((c) => c.id === item.id)) return prev;
      return [...prev, { id: item.id, title: item.title, price: item.price, tag: item.tag }];
    });
    showToast(`Added "${item.title}" to your shopping bag.`);
  }, [showToast]);

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const checkout = useCallback(() => {
    showToast('Order submitted successfully!');
    setCartItems([]);
    closeDrawer();
  }, [showToast, closeDrawer]);

  // ── Close drawer on Escape ─────────────────────────────────────────────
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') closeDrawer(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeDrawer]);

  return (
    <div
      id="lgpsm-root"
      className="relative min-h-screen flex flex-col selection:bg-black selection:text-white overflow-x-clip"
    >
      {/* ── Fixed full-viewport dual-image reveal background (desktop only) */}
      <ImageRevealBackground />

      {/* ── Page content: sits above the fixed bg at z-10 ─────────────── */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* ── Header ──────────────────────────────────────────────────── */}
        <Header
          onOpenDrawer={openDrawer}
          cartCount={cartItems.length}
        />

        {/* ── Hero — full remaining viewport height ──────────────────── */}
        <main className="flex-1 flex flex-col">
          <Hero onShopClick={() => openDrawer('shop')} />
        </main>

        {/* ── Mobile static image — hidden on lg+ ───────────────────── */}
        <div
          className="lg:hidden bg-white"
          style={{ paddingInline: 'var(--pad-x)', paddingBottom: 'var(--pad-y)' }}
        >
          <div className="w-full aspect-[4/5] sm:aspect-[16/9] overflow-hidden border border-gray-200">
            <img
              src={BG_IMAGE_1}
              alt="LGPSM — Future Forward Fashion"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* ── Page footer ───────────────────────────────────────────── */}
        <footer
          className="bg-white border-t border-gray-100 py-5"
          style={{ paddingInline: 'var(--pad-x)' }}
        >
          <p
            className="font-jakarta text-center text-gray-400 uppercase tracking-widest"
            style={{ fontSize: 'var(--micro)' }}
          >
            LGPSM © 2026 — FUTURE FORWARD FASHION
          </p>
        </footer>
      </div>

      {/* ── Right-side drawers ─────────────────────────────────────────── */}
      {drawerOpen && (
        <Drawer
          type={drawerOpen}
          cartItems={cartItems}
          onClose={closeDrawer}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onCheckout={checkout}
        />
      )}

      {/* ── Toast notifications ────────────────────────────────────────── */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
