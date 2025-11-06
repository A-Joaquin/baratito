import { ArrowLeft, Star, MapPin, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { mockStores, type Store } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface FavoriteStoresScreenProps {
  favoriteStoreIds: Set<string>;
  onNavigate: (screen: string, data?: any) => void;
  onToggleFavorite: (storeId: string) => void;
}

export function FavoriteStoresScreen({ favoriteStoreIds, onNavigate, onToggleFavorite }: FavoriteStoresScreenProps) {
  const favoriteStores = mockStores.filter(store => favoriteStoreIds.has(store.id));

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: 'var(--app-background)' }}>
      {/* Header */}
      <div className="bg-white border-b border-border p-6 space-y-2">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('profile')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h2>Tiendas Favoritas</h2>
            <p className="text-sm text-muted-foreground">
              {favoriteStores.length} {favoriteStores.length === 1 ? 'tienda favorita' : 'tiendas favoritas'}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {favoriteStores.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" 
              style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}>
              <Star className="w-8 h-8" style={{ color: 'var(--orange)' }} />
            </div>
            <h3 className="mb-2">No tienes tiendas favoritas</h3>
            <p className="text-muted-foreground mb-6">
              Marca tus tiendas favoritas para recibir notificaciones de sus ofertas
            </p>
            <Button
              onClick={() => onNavigate('list')}
              style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
            >
              Explorar Tiendas
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {favoriteStores.map((store) => (
              <Card key={store.id} className="overflow-hidden">
                <div className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <ImageWithFallback
                        src={store.logo}
                        alt={store.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="line-clamp-1">{store.name}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {store.description}
                          </p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => onToggleFavorite(store.id)}
                        >
                          <Star 
                            className="w-5 h-5 fill-current" 
                            style={{ color: 'var(--orange)' }} 
                          />
                        </Button>
                      </div>
                      <Badge 
                        variant="secondary" 
                        className="mt-2"
                        style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)', color: 'var(--orange)' }}
                      >
                        {store.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{store.address}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{store.schedule}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      variant="outline"
                      onClick={() => onNavigate('store-profile', store)}
                    >
                      Ver Perfil
                    </Button>
                    <Button
                      className="flex-1"
                      style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
                      onClick={() => onNavigate('map')}
                    >
                      Cómo Llegar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
