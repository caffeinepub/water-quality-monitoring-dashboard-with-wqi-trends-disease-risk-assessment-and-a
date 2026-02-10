import { ReactNode, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Menu, Droplet, BarChart3, AlertTriangle, Bell, BookOpen, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { UnreadAlertsBadge } from '../alerts/UnreadAlertsBadge';
import { SiFacebook, SiX, SiLinkedin } from 'react-icons/si';

interface DashboardLayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/data-entry', label: 'Data Entry', icon: Droplet },
  { path: '/measurements', label: 'Measurements', icon: BarChart3 },
  { path: '/trends', label: 'Trends', icon: BarChart3 },
  { path: '/risk', label: 'Risk Assessment', icon: AlertTriangle },
  { path: '/alerts', label: 'Alerts', icon: Bell, badge: true },
  { path: '/methodology', label: 'Methodology', icon: BookOpen },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/data-entry' && location.pathname === '/') return true;
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b">
                    <div className="flex items-center gap-2">
                      <Droplet className="h-6 w-6 text-primary" />
                      <span className="font-semibold text-lg">Water Quality</span>
                    </div>
                  </div>
                  <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            isActive(item.path)
                              ? 'bg-primary text-primary-foreground'
                              : 'hover:bg-accent hover:text-accent-foreground'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                          {item.badge && <UnreadAlertsBadge />}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
            <Link to="/" className="flex items-center gap-2">
              <Droplet className="h-6 w-6 text-primary" />
              <span className="font-semibold text-lg hidden sm:inline">Water Quality Monitor</span>
            </Link>
          </div>
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {item.badge && <UnreadAlertsBadge />}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Hero Image */}
      <div className="w-full bg-gradient-to-r from-primary/10 to-accent/10 border-b">
        <div className="container">
          <img
            src="/assets/generated/dashboard-hero.dim_1600x500.png"
            alt="Water Quality Monitoring"
            className="w-full h-32 sm:h-40 md:h-48 object-cover rounded-b-lg"
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 container py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-auto">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              © 2026. Built with ❤️ using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
