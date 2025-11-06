import { ArrowLeft, Bell, Star, TrendingUp, Shield, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface PremiumBenefitsScreenProps {
  onNavigate: (screen: string) => void;
}

export function PremiumBenefitsScreen({ onNavigate }: PremiumBenefitsScreenProps) {
  const benefits = [
    {
      icon: Bell,
      title: 'Alertas Personalizadas',
      description: 'Recibe notificaciones instantáneas sobre ofertas que coincidan con tus preferencias'
    },
    {
      icon: Star,
      title: 'Ofertas Exclusivas',
      description: 'Accede a ofertas premium no disponibles para usuarios gratuitos'
    },
    {
      icon: Shield,
      title: 'Experiencia Sin Anuncios',
      description: 'Disfruta de la aplicación sin publicidad ni interrupciones'
    },
    {
      icon: TrendingUp,
      title: 'Rastreador de Ahorros',
      description: 'Rastrea cuánto dinero ahorras con análisis detallados'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'rgba(106, 27, 154, 0.05)' }}>
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('welcome')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>Beneficios Premium</h2>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="text-center space-y-4 py-8">
          <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
            style={{ backgroundColor: 'var(--purple)' }}>
            <Star className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-2">
            <h1>Desbloquea Premium</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Obtén acceso a ofertas exclusivas y funciones premium
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title} className="p-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}>
                    <Icon className="w-6 h-6" style={{ color: 'var(--purple)' }} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3>{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                  <Check className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: 'var(--purple)' }} />
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-6 space-y-4" style={{ backgroundColor: 'var(--purple)', color: 'var(--purple-foreground)' }}>
          <div className="text-center space-y-2">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-4xl">$9.99</span>
              <span className="text-xl opacity-80">/mes</span>
            </div>
            <p className="opacity-90">Cancela cuando quieras, sin compromisos</p>
          </div>
          <Button
            className="w-full bg-white hover:bg-gray-100"
            size="lg"
            style={{ color: 'var(--purple)' }}
            onClick={() => onNavigate('map')}
          >
            Suscribirse Ahora
          </Button>
          <p className="text-xs text-center opacity-75">
            7 días de prueba gratis • No se requiere tarjeta de crédito
          </p>
        </Card>

        <div className="text-center">
          <button
            onClick={() => onNavigate('login')}
            className="text-muted-foreground underline"
          >
            Tal vez más tarde, continuar con la versión gratuita
          </button>
        </div>
      </div>
    </div>
  );
}