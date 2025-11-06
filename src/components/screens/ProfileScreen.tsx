import { Settings, Bookmark, ChevronRight, Store } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import type { Offer } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProfileScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  savedOffers: Offer[];
}

export function ProfileScreen({ onNavigate, savedOffers }: ProfileScreenProps) {

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: 'var(--app-background)' }}>
      <div className="bg-white border-b border-border p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2>Perfil</h2>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('settings')}
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--orange)' }}>
            <span className="text-2xl text-white">JD</span>
          </div>
          <div className="flex-1">
            <h3>Juan Pérez</h3>
            <p className="text-muted-foreground">juan.perez@correo.com</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3>Ofertas Guardadas</h3>
              {savedOffers.length > 0 && (
                <span 
                  className="px-2 py-0.5 rounded-full text-xs"
                  style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)', color: 'var(--orange)' }}
                >
                  {savedOffers.length}
                </span>
              )}
            </div>
            {savedOffers.length > 0 && (
              <button 
                className="text-sm" 
                style={{ color: 'var(--orange)' }}
                onClick={() => onNavigate('saved')}
              >
                Ver todas
              </button>
            )}
          </div>
          {savedOffers.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-lg border border-border">
              <Bookmark className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No tienes ofertas guardadas</p>
              <Button
                size="sm"
                className="mt-3"
                onClick={() => onNavigate('list')}
                style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
              >
                Explorar Ofertas
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {savedOffers.slice(0, 3).map((offer) => (
                <Card key={offer.id} className="p-4">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg bg-gray-200 flex-shrink-0 overflow-hidden">
                      <ImageWithFallback src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="truncate">{offer.storeName}</h4>
                      <p className="text-sm text-muted-foreground truncate">{offer.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm" style={{ color: 'var(--orange)' }}>
                          {offer.discount}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {offer.distance}km de distancia
                        </span>
                      </div>
                    </div>
                    <button onClick={() => onNavigate('detail', offer)}>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <Card className="p-4 space-y-3">
          <h3>Estadísticas Rápidas</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl" style={{ color: 'var(--orange)' }}>{savedOffers.length}</div>
              <p className="text-sm text-muted-foreground">Guardadas</p>
            </div>
            
            <div>
              <div className="text-2xl" style={{ color: 'var(--orange)' }}>8</div>
              <p className="text-sm text-muted-foreground">Usadas</p>
            </div>
          </div>
        </Card>

        <div className="space-y-2">
          <button
            onClick={() => onNavigate('vendor-dashboard')}
            className="w-full flex items-center justify-between p-4 bg-white rounded-lg border-2"
            style={{ borderColor: 'var(--orange)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}>
                <Store className="w-5 h-5" style={{ color: 'var(--orange)' }} />
              </div>
              <div className="text-left">
                <div className="text-sm">Cambiar a Modo Vendedor</div>
                <div className="text-xs text-muted-foreground">Administra tus tiendas y promociones</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: 'var(--orange)' }} />
          </button>
          
          <button
            onClick={() => onNavigate('notifications')}
            className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-border"
          >
            <span>Preferencias de Notificaciones</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => onNavigate('favorite-stores')}
            className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-border"
          >
            <span>Tiendas Favoritas</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}