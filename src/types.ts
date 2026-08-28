export type DrawerType = 'audit' | 'contact' | null;

export interface ToastMessage {
  id: string;
  text: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message?: string;
}
