import { ShoppingBag, MapPin, Tag } from "lucide-react";
import { Button } from "../ui/button";

interface WelcomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function WelcomeScreen({
  onNavigate,
}: WelcomeScreenProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--app-background)" }}
    >
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--orange)" }}
        >
          <Tag className="w-12 h-12 text-white" />
        </div>

        <div className="text-center space-y-4">
          <h1>BaratitoApp</h1>
          <h2>Encuentra ofertas cercanas en segundos</h2>
          <p className="text-muted-foreground max-w-sm">
            Descubre ofertas y descuentos exclusivos de tiendas
            cerca de ti
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin
                className="w-5 h-5"
                style={{ color: "var(--orange)" }}
              />
              <span>Basado en ubicación</span>
            </div>
            <div className="flex items-center gap-2">
              <ShoppingBag
                className="w-5 h-5"
                style={{ color: "var(--orange)" }}
              />
              <span>Ofertas reales</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-3">
        <Button
          className="w-full"
          onClick={() => onNavigate("login")}
          style={{
            backgroundColor: "var(--orange)",
            color: "var(--orange-foreground)",
          }}
        >
          Continuar como Usuario Gratis
        </Button>
        {/* <Button
          className="w-full"
          onClick={() => onNavigate("premium")}
          style={{
            backgroundColor: "var(--purple)",
            color: "var(--purple-foreground)",
          }}
        >
          Explorar Beneficios Premium
        </Button> */}
        <Button
          variant="ghost"
          className="w-full"
          onClick={() => onNavigate("map")}
        >
          Continuar como Invitado
        </Button>
        <div className="flex justify-center gap-2 pt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor:
                  i === 0 ? "var(--orange)" : "var(--muted)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}