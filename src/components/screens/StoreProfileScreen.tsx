import { ArrowLeft, Star, MapPin, Clock, Phone, Share2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { type Store } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { StoreLocationMap } from '../StoreLocationMap';

interface StoreProfileScreenProps {
  store: Store | null;
  onNavigate: (screen: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (storeId: string) => void;
}

export function StoreProfileScreen({ 
  store, 
  onNavigate, 
  isFavorite = false, 
  onToggleFavorite 
}: StoreProfileScreenProps) {
  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No hay tienda seleccionada</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header Image */}
      <div className="relative h-64">
        <ImageWithFallback
          src={store.logo}
          alt={store.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <Button
            size="icon"
            variant="secondary"
            onClick={() => onNavigate('favorite-stores')}
            className="bg-white/90 backdrop-blur"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex gap-2">
            {onToggleFavorite && store && (
              <Button
                size="icon"
                variant="secondary"
                onClick={() => onToggleFavorite(store.id)}
                className="bg-white/90 backdrop-blur"
              >
                <Star 
                  className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} 
                  style={{ color: isFavorite ? 'var(--orange)' : undefined }} 
                />
              </Button>
            )}
            <Button
              size="icon"
              variant="secondary"
              className="bg-white/90 backdrop-blur"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <div className="absolute bottom-4 left-4">
          <Badge 
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
          >
            {store.category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 space-y-6">
        <div className="space-y-2">
          <h1>{store.name}</h1>
          <p className="text-muted-foreground">{store.description}</p>
        </div>

        <div className="space-y-3">
          <h3>Información de Contacto</h3>
          <Card className="p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}>
                <MapPin className="w-5 h-5" style={{ color: 'var(--orange)' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">Dirección</p>
                <p className="text-muted-foreground text-sm">{store.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}>
                <Clock className="w-5 h-5" style={{ color: 'var(--orange)' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">Horario</p>
                <p className="text-muted-foreground text-sm">{store.schedule}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <h3>Ubicación</h3>
          <div className="bg-app-background rounded-lg overflow-hidden" style={{ height: '280px' }}>
            <StoreLocationMap location={store.location} storeName={store.name} />
          </div>
        </div>

        <div className="space-y-3">
          <h3>Ofertas Activas</h3>
          <Card className="p-6 text-center">
            <div 
              className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center"
              style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}
            >
              <span className="text-xl" style={{ color: 'var(--orange)' }}>3</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Esta tienda tiene 3 ofertas activas disponibles
            </p>
            <Button
              className="mt-4"
              variant="outline"
              onClick={() => onNavigate('list')}
            >
              Ver Ofertas
            </Button>
          </Card>
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 border-t border-border space-y-3">
        <Button
          className="w-full"
          size="lg"
          style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
        >
          <MapPin className="w-5 h-5 mr-2" />
          Cómo Llegar
        </Button>
        <Button
          className="w-full"
          size="lg"
          variant="outline"
        >
          <Phone className="w-5 h-5 mr-2" />
          Llamar a la Tienda
        </Button>
      </div>
    </div>
  );
}
