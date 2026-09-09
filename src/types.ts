export type DrawerType = 'shop' | 'collections' | 'journal' | 'cart';

export interface ToastMessage {
  id: string;
  text: string;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  tag: string;
}
