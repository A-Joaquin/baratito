import { Home, List, Bookmark, Bell, User } from 'lucide-react';

interface BottomNavProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
  savedCount?: number;
}

export function BottomNav({ activeScreen, onNavigate, savedCount = 0 }: BottomNavProps) {
  const navItems = [
    { id: 'map', icon: Home, label: 'Inicio' },
    { id: 'list', icon: List, label: 'Ofertas' },
    { id: 'saved', icon: Bookmark, label: 'Guardadas' },
    { id: 'notifications', icon: Bell, label: 'Alertas' },
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-20">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          const showBadge = item.id === 'saved' && savedCount > 0;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center justify-center flex-1 h-full gap-1 relative"
              style={{
                color: isActive ? 'var(--orange)' : 'var(--muted-foreground)'
              }}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {showBadge && (
                  <span 
                    className="absolute -top-2 -right-2 w-4 h-4 rounded-full flex items-center justify-center text-xs text-white"
                    style={{ backgroundColor: 'var(--orange)', fontSize: '10px' }}
                  >
                    {savedCount > 9 ? '9+' : savedCount}
                  </span>
                )}
              </div>
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}