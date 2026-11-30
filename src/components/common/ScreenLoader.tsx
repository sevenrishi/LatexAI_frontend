import React from 'react'
import { KolomlyIcon } from '@/components/brand'
import { cn } from '@/lib/utils'

export interface ScreenLoaderProps {
  className?: string
  fullScreen?: boolean
  message?: string
  iconSize?: number
  spinnerSize?: number
  strokeWidth?: number
}

export function ScreenLoader({
  className,
  fullScreen = true,
  message,
  iconSize = 48,
  spinnerSize = 96,
  strokeWidth = 5.5,
}: ScreenLoaderProps) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const dashoffset = circumference * 0.68

  return (
    <div
      className={cn(
        'flex items-center justify-center bg-background text-foreground transition-colors',
        fullScreen ? 'fixed inset-0 z-50 min-h-screen w-screen' : 'min-h-[50vh] w-full',
        className
      )}
      role="status"
      aria-label={message || 'Loading'}
    >
      <div className="flex flex-col items-center justify-center gap-4">
        {/* Thick Round Spinner Ring with Centered Big K Logo */}
        <div
          className="relative flex items-center justify-center"
          style={{ width: spinnerSize, height: spinnerSize }}
        >
          {/* Circular Spinner */}
          <svg
            className="w-full h-full animate-spin text-primary"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            {/* Background Track */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="opacity-15"
            />
            {/* Thick Round Spinning Arc */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashoffset}
              className="opacity-100"
            />
          </svg>

          {/* Big K Logo Centered Horizontally and Vertically */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <KolomlyIcon height={iconSize} />
          </div>
        </div>

        {/* Screen Reader or Optional Subtitle Text */}
        {message ? (
          <p className="text-xs font-medium text-muted-foreground tracking-wide animate-pulse">
            {message}
          </p>
        ) : (
          <span className="sr-only">Loading...</span>
        )}
      </div>
    </div>
  )
}

export default ScreenLoader
