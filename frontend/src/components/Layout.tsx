import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ListTodo,
  MapPinned,
  MessageSquareWarning,
  Home,
  Menu,
  Sun,
  Moon,
  Bell,
  Search,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTE_PATHS } from '@/lib';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** 
 * Utility for merging tailwind classes
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { name: 'Dashboard', path: ROUTE_PATHS.DASHBOARD, icon: LayoutDashboard },
  { name: 'Projects List', path: ROUTE_PATHS.PROJECTS, icon: ListTodo },
  { name: 'Map View', path: ROUTE_PATHS.MAP, icon: MapPinned },
  { name: 'Complaints', path: ROUTE_PATHS.COMPLAINTS, icon: MessageSquareWarning },
];

export function Layout({ children }: LayoutProps) {
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeItem = NAV_ITEMS.find((item) => item.path === location.pathname) || { name: 'Overview' };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <ShieldCheck className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-lg leading-tight tracking-tight uppercase">PETMS</span>
          <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Gov. Transparency</span>
        </div>
      </div>

      <Separator className="bg-sidebar-border/50 mx-6 w-auto" />

      <ScrollArea className="flex-1 py-6">
        <nav className="px-4 space-y-1">
          <NavLink
            to={ROUTE_PATHS.HOME}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                  : 'hover:bg-sidebar-accent/50 text-muted-foreground hover:text-sidebar-foreground'
              )
            }
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </NavLink>

          <div className="pt-4 pb-2 px-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
              Main Menu
            </p>
          </div>

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 relative group',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                    : 'hover:bg-sidebar-accent/50 text-muted-foreground hover:text-sidebar-foreground'
                )
              }
            >
              <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span>{item.name}</span>
              {location.pathname === item.path && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </NavLink>
          ))}
        </nav>
      </ScrollArea>

      <div className="p-4 mt-auto">
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4">
          <p className="text-xs font-semibold text-primary mb-1">Audit System v2.6</p>
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            Monitoring public expenditure across 28 states in real-time.
          </p>
          <Button variant="link" className="p-0 h-auto text-[10px] text-primary mt-2 font-bold uppercase tracking-wider">
            View Reports <ChevronRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 border-r border-sidebar-border hidden lg:block z-50">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col min-h-screen transition-all duration-300">
        {/* Header */}
        <header
          className={cn(
            'sticky top-0 z-40 w-full transition-all duration-300 border-b',
            isScrolled
              ? 'bg-background/80 backdrop-blur-xl border-border/50 py-3 shadow-sm'
              : 'bg-transparent border-transparent py-5'
          )}
        >
          <div className="px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden hover:bg-accent">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-64 border-r-0">
                  <SidebarContent />
                </SheetContent>
              </Sheet>

              <div className="hidden md:flex flex-col">
                <h2 className="text-lg font-bold tracking-tight">{activeItem.name}</h2>
                <p className="text-xs text-muted-foreground font-medium">Public Expenditure Tracking System</p>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden sm:flex items-center bg-muted/50 rounded-full px-3 py-1.5 border border-border/50 focus-within:ring-2 ring-primary/20 transition-all">
                <Search className="w-4 h-4 text-muted-foreground mr-2" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="bg-transparent border-none outline-none text-sm w-32 xl:w-64 placeholder:text-muted-foreground/60"
                />
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full hover:bg-accent transition-colors"
              >
                <AnimatePresence mode="wait">
                  {isDarkMode ? (
                    <motion.div
                      key="sun"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                    >
                      <Sun className="w-5 h-5 text-accent" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                    >
                      <Moon className="w-5 h-5 text-primary" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>

              <div className="relative">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Bell className="w-5 h-5" />
                </Button>
                <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
              </div>

              <div className="flex items-center gap-3 pl-2 border-l border-border/50">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-sm font-bold leading-none">Admin Portal</span>
                  <span className="text-[10px] text-muted-foreground font-semibold uppercase">Gov. of India</span>
                </div>
                <div className="w-9 h-9 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center font-bold text-accent text-sm">
                  GOI
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 flex flex-col">
          <div className="p-6 md:p-8 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="max-w-[1600px] mx-auto w-full h-full"
            >
              {children}
            </motion.div>
          </div>

          <footer className="px-8 py-6 border-t border-border/40 text-center sm:text-left bg-muted/20">
            <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground font-medium">
                © 2026 Public Expenditure Transparency & Monitoring System (PETMS). Official Government Portal.
              </p>
              <div className="flex items-center gap-6">
                <Link to="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link to="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">
                  Accessibility
                </Link>
                <Link to="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
