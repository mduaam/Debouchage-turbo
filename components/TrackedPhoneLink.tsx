'use client';

import type { ReactNode } from 'react';
import { PHONE_HREF } from '@/lib/hydroheat-data';

interface TrackedPhoneLinkProps {
  zoneSlug?: string;
  placement?: string;
  className?: string;
  children: ReactNode;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function TrackedPhoneLink({
  zoneSlug,
  placement = 'hero',
  className = '',
  children,
}: TrackedPhoneLinkProps) {
  const handleClick = () => {
    if (typeof window === 'undefined') return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'phone_call_click',
      zone_slug: zoneSlug || 'global',
      cta_placement: placement,
    });
  };

  return (
    <a
      href={PHONE_HREF}
      onClick={handleClick}
      data-zone={zoneSlug}
      data-placement={placement}
      className={className}
    >
      {children}
    </a>
  );
}
