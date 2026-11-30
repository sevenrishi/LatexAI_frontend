import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { supabase } from '@/lib/supabase'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { NetworkBanner } from '@/components/common/NetworkBanner'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  LayoutDashboard,
  User,
  FileCode2,
  History,
  Settings,
  Menu,
  X,
  ChevronLeft,
  LogOut,
  PlusCircle,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { KolomlyIcon, KolomlyLogo } from '@/components/brand'

interface NavItem {
  name: string
  href: string
  icon: LucideIcon
  highlight?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Profile KB', href: '/profile', icon: User },
  { name: 'Templates', href: '/templates', icon: FileCode2 },
  { name: 'History', href: '/history', icon: History },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function AppLayout() {
  const navigate = useNavigate()
  const { user, profile, clearAuth } = useAuthStore()
  const {
    sidebarCollapsed,
    toggleSidebar,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useUIStore()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    clearAuth()
    navigate('/login')
  }

  const resolveLayoutName = () => {
    const candidates = [
      profile?.fullName,
      user?.user_metadata?.full_name,
      user?.user_metadata?.fullName,
      user?.user_metadata?.name,
      user?.email ? user.email.split('@')[0] : null,
    ]
    for (const name of candidates) {
      if (typeof name === 'string' && name.trim()) {
        const clean = name.trim()
        if (clean !== 'Alex Rivera' && clean !== 'Alex Morgan') {
          return clean
        }
      }
    }
    return user?.email || 'User'
  }

  const userDisplayName = resolveLayoutName()
  const userInitials = (userDisplayName || 'U')
    .split(' ')
    .filter(Boolean)
    .map((n: string) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase() || 'U'

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Skip to Main Content Link for A11y (FE-7.02) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Sheet */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-card p-4 transition-transform duration-300 ease-in-out md:hidden',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <Link
            to="/dashboard"
            className="flex items-center transition-opacity hover:opacity-90"
            onClick={() => setMobileMenuOpen(false)}
            title="Kolomly"
          >
            <KolomlyLogo width={98} height={37} />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="mt-4 flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    item.highlight && !isActive && 'text-primary font-semibold'
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-border pt-4">
          <div className="flex items-center gap-3 px-2 py-1">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarImage src={profile?.avatarUrl} />
              <AvatarFallback>{userInitials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-foreground">{userDisplayName}</p>
              <p className="truncate text-[11px] text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="mt-3 w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Desktop Sidebar (Fixed Left Panel) */}
      <aside
        className={cn(
          'hidden border-r border-border bg-card transition-[width] duration-300 ease-in-out md:flex md:flex-col h-screen sticky top-0 shrink-0 z-40',
          sidebarCollapsed ? 'w-18' : 'w-64'
        )}
      >
        <div className="flex h-12 shrink-0 items-center border-b border-border relative overflow-visible transition-all duration-300">
          {/* While collapsed: show only the compact K icon centered */}
          <button
            type="button"
            onClick={toggleSidebar}
            className={cn(
              'absolute inset-0 flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out focus:outline-hidden',
              sidebarCollapsed
                ? 'opacity-100 scale-100 pointer-events-auto'
                : 'opacity-0 scale-75 pointer-events-none'
            )}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            tabIndex={sidebarCollapsed ? 0 : -1}
          >
            <KolomlyIcon height={34} className="hover:opacity-85 hover:scale-105 transition-transform duration-200" />
          </button>

          {/* While expanded: show full Kolomly logo aligned with navigation tabs */}
          <Link
            to="/dashboard"
            className={cn(
              'flex items-center pl-6 transition-all duration-300 ease-in-out hover:opacity-90',
              sidebarCollapsed
                ? 'opacity-0 scale-75 -translate-x-2 pointer-events-none'
                : 'opacity-100 scale-100 translate-x-0 pointer-events-auto'
            )}
            title="Kolomly"
            tabIndex={sidebarCollapsed ? -1 : 0}
          >
            <KolomlyLogo width={98} height={37} className="block" />
          </Link>

          <Button
            variant={sidebarCollapsed ? 'outline' : 'ghost'}
            size="icon"
            onClick={toggleSidebar}
            className={cn(
              'transition-all duration-300 ease-in-out cursor-pointer absolute top-1/2 -translate-y-1/2 z-50',
              sidebarCollapsed
                ? '-right-3 h-6 w-6 rounded-full bg-background border border-border shadow-md hover:bg-accent hover:scale-110 p-0 text-foreground'
                : 'right-2 h-7 w-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted'
            )}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft
              className={cn(
                'h-3.5 w-3.5 transition-transform duration-300 ease-in-out shrink-0',
                sidebarCollapsed ? 'rotate-180' : 'rotate-0'
              )}
            />
          </Button>
        </div>

        <nav className="flex-1 space-y-1.5 p-3 overflow-y-auto overflow-x-hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.href}
                to={item.href}
                title={sidebarCollapsed ? item.name : undefined}
                className={({ isActive }) =>
                  cn(
                    'flex items-center rounded-lg text-sm font-medium transition-all duration-200 overflow-hidden',
                    sidebarCollapsed
                      ? 'w-10 h-10 mx-auto justify-center px-0'
                      : 'w-full px-3 py-2 gap-3 h-10',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    item.highlight && !isActive && 'text-primary font-semibold'
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span
                  className={cn(
                    'transition-all duration-300 ease-in-out whitespace-nowrap overflow-hidden',
                    sidebarCollapsed
                      ? 'max-w-0 opacity-0 -translate-x-2 pointer-events-none'
                      : 'max-w-[160px] opacity-100 translate-x-0'
                  )}
                >
                  {item.name}
                </span>
              </NavLink>
            )
          })}
        </nav>

        <div className="p-3 shrink-0 flex justify-center">
          <NavLink
            to="/generate"
            title={sidebarCollapsed ? 'Tailor Resume' : undefined}
            className={cn(
              'flex items-center bg-primary text-primary-foreground shadow-sm font-semibold text-sm transition-all duration-200 overflow-hidden hover:bg-primary/90 cursor-pointer rounded-lg',
              sidebarCollapsed
                ? 'w-10 h-10 justify-center p-0 mx-auto'
                : 'w-full h-10 px-4 justify-center gap-2.5'
            )}
          >
            <PlusCircle className="h-5 w-5 shrink-0" />
            <span
              className={cn(
                'transition-all duration-300 ease-in-out whitespace-nowrap overflow-hidden',
                sidebarCollapsed
                  ? 'max-w-0 opacity-0 pointer-events-none'
                  : 'max-w-[160px] opacity-100 ml-2'
              )}
            >
              Tailor Resume
            </span>
          </NavLink>
        </div>

        <div className="border-t border-border p-3 shrink-0 flex justify-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn(
                  'flex items-center rounded-lg text-left transition-all duration-200 hover:bg-muted cursor-pointer overflow-hidden',
                  sidebarCollapsed
                    ? 'w-10 h-10 mx-auto justify-center p-0'
                    : 'w-full p-1.5 gap-3'
                )}
              >
                <Avatar className="h-8 w-8 shrink-0 border border-border">
                  <AvatarImage src={profile?.avatarUrl} />
                  <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    'min-w-0 flex-1 transition-all duration-300 ease-in-out overflow-hidden',
                    sidebarCollapsed
                      ? 'max-w-0 opacity-0 -translate-x-2 pointer-events-none'
                      : 'max-w-[160px] opacity-100 translate-x-0'
                  )}
                >
                  <p className="truncate text-xs font-semibold text-foreground whitespace-nowrap">{userDisplayName}</p>
                  <p className="truncate text-[10px] text-muted-foreground whitespace-nowrap">{user?.email}</p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-xs font-medium leading-none text-foreground">{userDisplayName}</p>
                  <p className="text-[11px] leading-none text-muted-foreground">{user?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/profile')}>
                <User className="mr-2 h-4 w-4" />
                Profile Knowledge Base
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/settings')}>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/help')}>
                <HelpCircle className="mr-2 h-4 w-4" />
                Help & Documentation
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0 h-screen overflow-hidden">
        <NetworkBanner />
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 md:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-4 w-4" />
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/help')}
              className="hidden sm:flex items-center gap-1.5 h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Help</span>
            </Button>
            <ThemeToggle />
          </div>
        </header>

        {/* Page Content Outlet */}
        <main id="main-content" tabIndex={-1} className="flex-1 overflow-y-auto p-3 sm:p-5 lg:px-6 lg:pt-3 lg:pb-2.5 focus:outline-none">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
