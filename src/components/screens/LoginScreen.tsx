import { Mail, Lock, Chrome, Facebook } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useState } from 'react';

interface LoginScreenProps {
  onNavigate: (screen: string) => void;
}

export function LoginScreen({ onNavigate }: LoginScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full space-y-8">
        <div className="text-center space-y-2">
          <h1>Bienvenido a BaratitoApp</h1>
          <p className="text-muted-foreground">
            {isSignUp ? 'Crea tu cuenta' : 'Inicia sesión en tu cuenta'}
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Correo electrónico</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="tu@correo.com"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="pl-10"
              />
            </div>
          </div>

          {!isSignUp && (
            <div className="text-right">
              <button className="text-sm" style={{ color: 'var(--purple)' }}>
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          )}

          <Button
            className="w-full"
            onClick={() => onNavigate('map')}
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
          >
            {isSignUp ? 'Registrarse' : 'Iniciar Sesión'}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-muted-foreground">
                O continúa con
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full">
              <Chrome className="w-5 h-5 mr-2" />
              Google
            </Button>
            <Button variant="outline" className="w-full">
              <Facebook className="w-5 h-5 mr-2" />
              Facebook
            </Button>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {isSignUp ? '¿Ya tienes una cuenta?' : "¿No tienes una cuenta?"}{' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              style={{ color: 'var(--purple)' }}
            >
              {isSignUp ? 'Iniciar Sesión' : 'Registrarse'}
            </button>
          </p>
          <button
            onClick={() => onNavigate('map')}
            className="text-sm text-muted-foreground mt-2 underline"
          >
            Continuar sin registrarse
          </button>
        </div>
      </div>
    </div>
  );
}