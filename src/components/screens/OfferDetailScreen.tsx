import { ArrowLeft, Bookmark, Share2, MapPin, Star, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import type { Offer } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { StoreLocationMap } from '../StoreLocationMap';

interface OfferDetailScreenProps {
  offer: Offer | null;
  onNavigate: (screen: string) => void;
  isSaved?: boolean;
  onToggleSave?: (offerId: string) => void;
}

export function OfferDetailScreen({ offer, onNavigate, isSaved = false, onToggleSave }: OfferDetailScreenProps) {

  if (!offer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No hay oferta seleccionada</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="relative h-80">
        <ImageWithFallback
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <Button
            size="icon"
            variant="secondary"
            onClick={() => onNavigate('list')}
            className="bg-white/90 backdrop-blur"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex gap-2">
            {onToggleSave && offer && (
              <Button
                size="icon"
                variant="secondary"
                onClick={() => onToggleSave(offer.id)}
                className="bg-white/90 backdrop-blur"
              >
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} style={{ color: isSaved ? 'var(--orange)' : undefined }} />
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
            className="text-lg px-4 py-2"
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
          >
            {offer.discount} OFF
          </Badge>
        </div>
        {offer.isPremium && (
          <div className="absolute top-4 right-4">
            <Badge 
              style={{ backgroundColor: 'var(--purple)', color: 'var(--purple-foreground)' }}
              className="flex items-center gap-1"
            >
              <Star className="w-4 h-4" />
              Solo Premium
            </Badge>
          </div>
        )}
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="space-y-2">
          <h1>{offer.title}</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5" />
            <span>{offer.storeName} • {offer.distance}km de distancia</span>
          </div>
        </div>

        <div className="space-y-3">
          <h3>Descripción</h3>
          <p className="text-muted-foreground leading-relaxed">
            {offer.description}
          </p>
        </div>

        <div className="space-y-3">
          <h3>Términos y Condiciones</h3>
          <div className="bg-app-background rounded-lg p-4 space-y-2">
            <div className="flex items-start gap-2">
              <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
              <p className="text-muted-foreground text-sm">{offer.terms}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3>Ubicación</h3>
          <div className="bg-app-background rounded-lg overflow-hidden" style={{ height: '240px' }}>
            <StoreLocationMap location={offer.location} storeName={offer.storeName} />
          </div>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{offer.storeName} • {offer.distance}km de tu ubicación</span>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-border space-y-3">
        <Button
          className="w-full"
          size="lg"
          style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
        >
          Cómo Llegar
        </Button>
        <Button
          className="w-full"
          size="lg"
          variant="outline"
        >
          Llamar a la Tienda
        </Button>
      </div>
    </div>
  );
}