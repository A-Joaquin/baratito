import { MapPin, Bookmark } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import type { Offer } from '../lib/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OfferCardProps {
  offer: Offer;
  onViewDetails: (offer: Offer) => void;
  isSaved?: boolean;
  onToggleSave?: (offerId: string) => void;
}

export function OfferCard({ offer, onViewDetails, isSaved = false, onToggleSave }: OfferCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-48">
        <ImageWithFallback
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge 
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
          >
            {offer.discount}
          </Badge>
        </div>
        {onToggleSave && (
          <div className="absolute bottom-2 right-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(offer.id);
              }}
              className="bg-white/90 backdrop-blur h-8 w-8"
            >
              <Bookmark 
                className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                style={{ color: isSaved ? 'var(--orange)' : undefined }}
              />
            </Button>
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          <h3 className="line-clamp-1">{offer.title}</h3>
          <p className="text-muted-foreground line-clamp-2">{offer.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p>{offer.storeName}</p>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{offer.distance}km de distancia</span>
            </div>
          </div>
          <Button
            onClick={() => onViewDetails(offer)}
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
          >
            Ver
          </Button>
        </div>
      </div>
    </Card>
  );
}