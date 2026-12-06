import { useEffect, useSyncExternalStore } from 'react';

const BASE_INR = 15000;

const CURRENCY_CYCLE = ['INR', 'USD', 'AED', 'GBP', 'EUR', 'SGD', 'AUD', 'CAD', 'SAR'] as const;

const FALLBACK_RATES: Record<string, number> = {
  INR: 1,
  USD: 0.0117,
  AED: 0.043,
  GBP: 0.0092,
  EUR: 0.0108,
  SGD: 0.0157,
  AUD: 0.0182,
  CAD: 0.0165,
  SAR: 0.044,
};

interface PriceState {
  index: number;
  rates: Record<string, number>;
}

let state: PriceState = {
  index: 0,
  rates: { ...FALLBACK_RATES },
};

const listeners = new Set<() => void>();
let timersStarted = false;

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return state;
}

function formatConverted(currency: string, rates: Record<string, number>): string {
  if (currency === 'INR') {
    return '₹15,000';
  }
  const rate = rates[currency] ?? FALLBACK_RATES[currency] ?? FALLBACK_RATES.USD;
  const raw = BASE_INR * rate;
  const rounded = raw >= 50 ? Math.round(raw / 5) * 5 : Math.max(1, Math.round(raw));

  if (currency === 'AED') return `AED ${rounded}`;
  if (currency === 'SAR') return `SAR ${rounded}`;

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(rounded);
  } catch {
    return `${currency} ${rounded.toLocaleString()}`;
  }
}

export function useLocalizedPrice() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    if (timersStarted || typeof window === 'undefined') return;
    timersStarted = true;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    // Fetch live INR exchange rates once
    fetch('https://open.er-api.com/v6/latest/INR')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.rates && typeof data.rates === 'object') {
          state = {
            ...state,
            rates: { ...state.rates, ...data.rates, INR: 1 },
          };
          emit();
        }
      })
      .catch(() => {
        // Keep built-in fallback rates
      });

    if (!prefersReduced) {
      window.setInterval(() => {
        state = {
          ...state,
          index: (state.index + 1) % CURRENCY_CYCLE.length,
        };
        emit();
      }, 1000);
    }
  }, []);

  const currency = CURRENCY_CYCLE[snap.index];
  const formattedPrice = formatConverted(currency, snap.rates);

  return {
    currency,
    formattedPrice,
  };
}
