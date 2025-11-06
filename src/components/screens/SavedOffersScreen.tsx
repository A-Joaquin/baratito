import { ArrowLeft, Bookmark } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import type { Offer } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SavedOffersScreenProps {
  savedOffers: Offer[];
  onNavigate: (screen: string, data?: any) => void;
  onToggleSave: (offerId: string) => void;
}

export function SavedOffersScreen({ savedOffers, onNavigate, onToggleSave }: SavedOffersScreenProps) {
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
            <h2>Ofertas Guardadas</h2>
            <p className="text-sm text-muted-foreground">
              {savedOffers.length} {savedOffers.length === 1 ? 'oferta guardada' : 'ofertas guardadas'}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {savedOffers.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" 
              style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}>
              <Bookmark className="w-8 h-8" style={{ color: 'var(--orange)' }} />
            </div>
            <h3 className="mb-2">No tienes ofertas guardadas</h3>
            <p className="text-muted-foreground mb-6">
              Guarda tus ofertas favoritas para acceder a ellas rápidamente
            </p>
            <Button
              onClick={() => onNavigate('list')}
              style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
            >
              Explorar Ofertas
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {savedOffers.map((offer) => (
              <Card key={offer.id} className="overflow-hidden">
                <div className="flex gap-3 p-3">
                  <div 
                    className="w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden cursor-pointer"
                    onClick={() => onNavigate('detail', offer)}
                  >
                    <ImageWithFallback
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="line-clamp-1">{offer.title}</h4>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="flex-shrink-0"
                        onClick={() => onToggleSave(offer.id)}
                      >
                        <Bookmark 
                          className="w-4 h-4 fill-current" 
                          style={{ color: 'var(--orange)' }} 
                        />
                      </Button>
                    </div>
                    <p className="text-sm">{offer.storeName}</p>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                      {offer.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge 
                        variant="secondary"
                        style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)', color: 'var(--orange)' }}
                      >
                        {offer.discount}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {offer.distance}km
                      </span>
                    </div>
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
