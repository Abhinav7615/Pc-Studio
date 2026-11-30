import Link from 'next/link';
import Image from 'next/image';
import { LOADING_GADGETS } from '@/lib/animationSettings';
import { AUTH_SHOWCASE_DEFAULTS, type AuthShowcaseSettings } from '@/lib/authShowcaseSettings';
import { useThemeSettings } from '@/components/ThemeProvider';

interface AuthShowcaseProps {
  mode: 'login' | 'register';
  settings?: Partial<AuthShowcaseSettings>;
  animationsEnabled?: boolean;
  preview?: boolean;
}

export default function AuthShowcase({
  mode,
  settings,
  animationsEnabled = true,
  preview = false,
}: AuthShowcaseProps) {
  const savedSettings = useThemeSettings();
  const showcase = { ...AUTH_SHOWCASE_DEFAULTS, ...savedSettings, ...settings };
  const content = mode === 'login'
    ? {
        eyebrow: showcase.authShowcaseLoginEyebrow,
        title: showcase.authShowcaseLoginTitle,
        description: showcase.authShowcaseLoginDescription,
      }
    : {
        eyebrow: showcase.authShowcaseRegisterEyebrow,
        title: showcase.authShowcaseRegisterTitle,
        description: showcase.authShowcaseRegisterDescription,
      };
  const devices = [
    { id: showcase.authShowcaseDeviceOne, image: showcase.authShowcaseDeviceOneImage, className: 'auth-showcase-device--laptop' },
    { id: showcase.authShowcaseDeviceTwo, image: showcase.authShowcaseDeviceTwoImage, className: 'auth-showcase-device--monitor' },
  ];

  return (
    <aside
      className={`auth-showcase auth-showcase--${mode}`}
      data-motion={animationsEnabled ? 'enabled' : 'disabled'}
      data-preview={preview ? 'true' : undefined}
    >
      <Link href="/" className="auth-showcase-brand" aria-label={`${showcase.authShowcaseBrandTitle} home`}>
        <span className="auth-showcase-brand-mark" aria-hidden="true">💻</span>
        <span>
          <strong>{showcase.authShowcaseBrandTitle}</strong>
          <small>{showcase.authShowcaseBrandSubtitle}</small>
        </span>
      </Link>

      <div className="auth-showcase-copy">
        <span className="auth-showcase-eyebrow">{content.eyebrow}</span>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
      </div>

      <div className="auth-showcase-art" aria-hidden="true">
        <span className="auth-showcase-orbit auth-showcase-orbit--one" />
        <span className="auth-showcase-orbit auth-showcase-orbit--two" />
        {devices.map((device, index) => {
          const gadget = LOADING_GADGETS.find(({ id }) => id === device.id);
          return (
            <span
              key={index}
              className={`auth-showcase-device ${device.className}`}
              title={gadget?.label || 'Custom device'}
            >
              {device.id === 'custom' && device.image
                ? <Image
                    src={device.image}
                    alt={gadget?.label || 'Custom device'}
                    width={112}
                    height={96}
                    unoptimized
                  />
                : gadget?.icon || '✨'}
            </span>
          );
        })}
        <span className="auth-showcase-spark auth-showcase-spark--one">✦</span>
        <span className="auth-showcase-spark auth-showcase-spark--two">✧</span>
      </div>

      <ul className="auth-showcase-points">
        {[showcase.authShowcaseFeatureOne, showcase.authShowcaseFeatureTwo, showcase.authShowcaseFeatureThree].map((feature, index) => (
          <li key={index}><span aria-hidden="true">✓</span>{feature}</li>
        ))}
      </ul>

      <p className="auth-showcase-footer">{showcase.authShowcaseFooter}</p>
    </aside>
  );
}
