import { Bell, Tag, Star, Heart, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { mockNotifications } from '../../lib/mockData';

interface NotificationsScreenProps {
  onNavigate: (screen: string) => void;
}

export function NotificationsScreen({ onNavigate }: NotificationsScreenProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'offer':
        return Tag;
      case 'premium':
        return Star;
      case 'favorite':
        return Heart;
      default:
        return Bell;
    }
  };

  const getColor = (type: string) => {
    return type === 'premium' ? 'var(--purple)' : 'var(--orange)';
  };

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: 'var(--app-background)' }}>
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('map')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h2>Notificaciones</h2>
          </div>
          <Button variant="ghost" size="sm">
            Marcar todo como leído
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-3">
        {mockNotifications.map((notification) => {
          const Icon = getIcon(notification.type);
          const color = getColor(notification.type);
          
          return (
            <Card
              key={notification.id}
              className={`p-4 ${!notification.isRead ? 'border-l-4' : ''}`}
              style={!notification.isRead ? { borderLeftColor: color } : {}}
            >
              <div className="flex gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4>{notification.title}</h4>
                    {!notification.isRead && (
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{ backgroundColor: color }} />
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.timestamp}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}

        {mockNotifications.length === 0 && (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3>No hay notificaciones aún</h3>
              <p className="text-muted-foreground">
                Te notificaremos cuando haya nuevas ofertas cercanas
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}