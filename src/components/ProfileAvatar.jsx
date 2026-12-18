import { useState } from 'react';
import { profile } from '../data/profile';

/**
 * Renders /images/profile.jpg from the public directory.
 * If missing or unable to load, gracefully renders a stylized initials-based avatar.
 * Never scrapes or substitutes another person's photo.
 */
export default function ProfileAvatar({
  size = 'md',
  className = '',
  alt = `${profile.name} — ${profile.brandMark}`,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = profile.profileImage;
  const showImage = Boolean(src) && !imgFailed;

  const sizeMap = {
    sm: { box: 'h-12 w-12 rounded-xl', text: 'text-base', ring: 'p-[2px]' },
    md: { box: 'h-16 w-16 rounded-2xl', text: 'text-xl', ring: 'p-[2px]' },
    lg: { box: 'h-24 w-24 sm:h-28 sm:w-28 rounded-3xl', text: 'text-3xl sm:text-4xl', ring: 'p-[2.5px]' },
  };
  const s = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`relative shrink-0 bg-gradient-to-br from-accent via-accent-blue to-accent-secondary ${s.box} ${s.ring} ${className}`}
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] bg-bg">
        {showImage ? (
          <img
            src={src}
            alt={alt}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            aria-label={`${profile.name} initials avatar`}
            className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-elevated via-bg to-surface"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  'radial-gradient(circle at 25% 25%, rgba(0,255,136,0.45), transparent 60%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.45), transparent 60%)',
              }}
            />
            <span
              className={`relative font-display font-bold tracking-wider text-gradient-brand ${s.text}`}
            >
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
