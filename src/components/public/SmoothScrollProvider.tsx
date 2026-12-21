'use client';

import React from 'react';

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  // Use native browser scrolling for crisp, immediate response on wheel, touch, and anchor clicks.
  return <>{children}</>;
}
