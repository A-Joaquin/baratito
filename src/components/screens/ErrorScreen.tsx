import { WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';

interface ErrorScreenProps {
  onRetry: () => void;
}

export function ErrorScreen({ onRetry }: ErrorScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-6" style={{ backgroundColor: 'var(--app-background)' }}>
      <div className="w-24 h-24 rounded-full bg-orange/10 flex items-center justify-center">
        <WifiOff className="w-12 h-12" style={{ color: 'var(--orange)' }} />
      </div>

      <div className="text-center space-y-2 max-w-sm">
        <h2>Sin Conexión a Internet</h2>
        <p className="text-muted-foreground">
          Por favor verifica tu conexión e intenta de nuevo. Asegúrate de estar conectado a internet.
        </p>
      </div>

      <Button
        onClick={onRetry}
        className="flex items-center gap-2"
        style={{ backgroundColor: 'var(--purple)', color: 'var(--purple-foreground)' }}
      >
        <RefreshCw className="w-5 h-5" />
        Reintentar Conexión
      </Button>

      <div className="text-center text-sm text-muted-foreground">
        <p>¿Sigues teniendo problemas?</p>
        <button className="underline" style={{ color: 'var(--orange)' }}>
          Contactar Soporte
        </button>
      </div>
    </div>
  );
}