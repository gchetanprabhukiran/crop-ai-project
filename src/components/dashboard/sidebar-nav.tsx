import Link from 'next/link';
import { Home, LineChart, Package, Leaf, Users, CloudSun, Bug } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/', icon: Home, label: 'Dashboard', active: false },
  { href: '/pest-diagnosis', icon: Bug, label: 'Pest Diagnosis', active: true },
  { href: '/weather', icon: CloudSun, label: 'Weather' },
  { href: '#', icon: LineChart, label: 'Analytics' },
  { href: '#', icon: Package, label: 'Farms', badge: 3 },
  { href: '#', icon: Users, label: 'Team' },
];

export function SidebarNav() {
  // Set the current page to active
  const updatedNavItems = navItems.map(item => ({
    ...item,
    active: typeof window !== 'undefined' ? window.location.pathname === item.href : item.active
  }));


  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-16 items-center border-b px-4 lg:h-16 lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Leaf className="h-6 w-6 text-primary-foreground" />
          <span className="font-headline text-xl text-primary-foreground">CropAI Predict</span>
        </Link>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {updatedNavItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground/80 transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${item.active ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
              {item.badge && (
                <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
                  {item.badge}
                </Badge>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
