import type { LoadingGadgetId } from '@/lib/animationSettings';

export type AuthShowcaseDeviceId = LoadingGadgetId | 'custom';

export interface AuthShowcaseSettings {
  authShowcaseAnimationsEnabled: boolean;
  authShowcaseBrandTitle: string;
  authShowcaseBrandSubtitle: string;
  authShowcaseLoginEyebrow: string;
  authShowcaseLoginTitle: string;
  authShowcaseLoginDescription: string;
  authShowcaseRegisterEyebrow: string;
  authShowcaseRegisterTitle: string;
  authShowcaseRegisterDescription: string;
  authShowcaseFeatureOne: string;
  authShowcaseFeatureTwo: string;
  authShowcaseFeatureThree: string;
  authShowcaseFooter: string;
  authShowcaseDeviceOne: AuthShowcaseDeviceId;
  authShowcaseDeviceTwo: AuthShowcaseDeviceId;
  authShowcaseDeviceOneImage: string;
  authShowcaseDeviceTwoImage: string;
}

export const AUTH_SHOWCASE_DEFAULTS: AuthShowcaseSettings = {
  authShowcaseAnimationsEnabled: true,
  authShowcaseBrandTitle: 'PC Studio',
  authShowcaseBrandSubtitle: 'Refurbished. Ready for you.',
  authShowcaseLoginEyebrow: 'WELCOME BACK',
  authShowcaseLoginTitle: 'Your next great setup starts here.',
  authShowcaseLoginDescription: 'Sign in to pick up where you left off and keep your PC Studio experience in one place.',
  authShowcaseRegisterEyebrow: 'JOIN PC STUDIO',
  authShowcaseRegisterTitle: 'Make room for better tech.',
  authShowcaseRegisterDescription: 'Create your account to get started with refurbished computers and accessories.',
  authShowcaseFeatureOne: 'Computers and accessories in one place',
  authShowcaseFeatureTwo: 'A simple, secure account experience',
  authShowcaseFeatureThree: 'Support when you need a hand',
  authShowcaseFooter: 'Good tech. A smarter way to shop.',
  authShowcaseDeviceOne: 'laptop',
  authShowcaseDeviceTwo: 'desktop',
  authShowcaseDeviceOneImage: '',
  authShowcaseDeviceTwoImage: '',
};

export function isAuthShowcaseDeviceId(value: unknown): value is AuthShowcaseDeviceId {
  return value === 'custom' || value === 'laptop' || value === 'desktop' || value === 'monitor' ||
    value === 'keyboard' || value === 'mouse' || value === 'phone' || value === 'headphones';
}

export function isAuthShowcaseImagePath(value: unknown): value is string {
  if (value === '') return true;
  if (typeof value !== 'string' || value.length > 300) return false;

  try {
    const url = new URL(value, 'http://localhost');
    const fileName = url.searchParams.get('file') || '';
    return url.pathname === '/api/upload' &&
      url.searchParams.size === 1 &&
      /^[a-zA-Z0-9._-]+$/.test(fileName);
  } catch {
    return false;
  }
}
