import * as React from 'react';

interface LoadingSkeletonProps {
  className?: string;
  height?: number | string;
  width?: number | string;
  radius?: string;
}

export function LoadingSkeleton({ className, height = 16, width = '100%', radius = '0.375rem' }: LoadingSkeletonProps) {
  return (
    <div
      className={className}
      style={{
        width,
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius: radius,
        background: 'linear-gradient(90deg, #1d2025 25%, #2a2f38 50%, #1d2025 75%)',
        backgroundSize: '200% 100%',
        animation: 'skeleton 1.4s ease-in-out infinite',
      }}
    />
  );
}

export function SkeletonText({ lines = 3, lastWidth = '60%' }: { lines?: number; lastWidth?: string }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <LoadingSkeleton
          key={i}
          height={16}
          width={i === lines - 1 ? lastWidth : '100%'}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={className} style={{ background: '#1d2025', borderRadius: '1rem', padding: '1.5rem' }}>
      <div className="space-y-4">
        <LoadingSkeleton height={24} width="40%" />
        <LoadingSkeleton height={16} width="100%" />
        <LoadingSkeleton height={16} width="70%" />
        <div className="grid grid-cols-3 gap-4 mt-4">
          {[0, 1, 2].map((i) => (
            <LoadingSkeleton key={i} height={64} width="100%" />
          ))}
        </div>
      </div>
    </div>
  );
}
