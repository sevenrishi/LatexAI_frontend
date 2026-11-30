import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { ScreenLoader } from '@/components/common/ScreenLoader'

export interface OnboardingGuardProps {
  requireCompleted?: boolean
}

export function OnboardingGuard({ requireCompleted = true }: OnboardingGuardProps) {
  const { session, user, onboardingCompleted, isLoading } = useAuthStore()

  if (isLoading) {
    return <ScreenLoader message="Loading profile..." />
  }

  // Not logged in is handled by ProtectedRoute
  if (!session || !user) {
    return <Navigate to="/login" replace />
  }

  // Email verification check
  const isDemo = Boolean(localStorage.getItem('latexai_demo_token'))
  const isEmailVerified = Boolean(
    isDemo ||
    user.email_confirmed_at ||
    user.confirmed_at ||
    user.app_metadata?.provider !== 'email' ||
    user.user_metadata?.email_verified === true
  )

  if (!isEmailVerified) {
    return <Navigate to={`/verify-email?email=${encodeURIComponent(user.email || '')}`} replace />
  }

  const isActuallyOnboarded = Boolean(
    onboardingCompleted ||
    user.user_metadata?.onboarding_completed ||
    (user.id && localStorage.getItem(`latexai_onboarded_${user.id}`) === 'true')
  )

  // If requireCompleted is true (for main app routes like /dashboard), but user has NOT completed onboarding
  if (requireCompleted && !isActuallyOnboarded) {
    return <Navigate to="/onboarding" replace />
  }

  // If requireCompleted is false (used on /onboarding route itself), but user HAS already completed onboarding
  if (!requireCompleted && isActuallyOnboarded) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
