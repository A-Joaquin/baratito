# 📱 Módulo de Vendedor - BaratitoApp

## 🎯 Descripción General

El módulo de vendedor permite a PyMEs, tiendas y cadenas gestionar su presencia en BaratitoApp. Los vendedores pueden crear tiendas, publicar promociones, ver estadísticas de rendimiento y administrar su plan de suscripción.

---

## 🏗️ Arquitectura del Módulo

### Pantallas Implementadas

1. **VendorDashboardScreen** - Panel principal del vendedor
2. **StoreRegistrationScreen** - Registro y edición de tiendas
3. **PromotionManagementScreen** - Gestión de promociones
4. **VendorStatsScreen** - Estadísticas y métricas (Premium)
5. **VendorSettingsScreen** - Configuración del comercio

### Flujo de Navegación

```
ProfileScreen (Usuario)
    ↓ [Cambiar a Modo Vendedor]
VendorDashboardScreen
    ├─→ StoreRegistrationScreen (Agregar/Editar Tienda)
    ├─→ PromotionManagementScreen (Gestionar Promociones)
    ├─→ VendorStatsScreen (Ver Estadísticas - Premium)
    └─→ VendorSettingsScreen (Configuración)
```

---

## 📊 Modelos de Datos

### Store (Tienda)
```typescript
interface Store {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  schedule: string;
  address: string;
  location: { lat: number; lng: number };
  vendorId: string;
}
```

### VendorPromotion (Promoción)
```typescript
interface VendorPromotion {
  id: string;
  storeId: string;
  storeName: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  category: string;
  visibility: 'free' | 'premium';
  startDate: string;
  endDate: string;
  status: 'active' | 'inactive' | 'expired';
  views?: number;
  clicks?: number;
}
```

### VendorStats (Estadísticas)
```typescript
interface VendorStats {
  totalViews: number;
  totalClicks: number;
  nearbyUsers: number;
  weeklyPerformance: { day: string; views: number; clicks: number }[];
}
```

---

## 🎨 Componentes y Características

### 1. VendorDashboardScreen

**Propósito**: Punto central de control para el vendedor

**Características**:
- Vista rápida de tiendas registradas
- Contador de promociones activas
- Botón de acceso rápido a secciones principales
- Alerta de upgrade para usuarios Free
- Botón para volver al modo usuario

**Diferencias Free vs Premium**:
| Característica | Free | Premium |
|---------------|------|---------|
| Promociones activas | Máx. 2 | Ilimitadas |
| Estadísticas | ❌ | ✅ |
| Visibilidad destacada | ❌ | ✅ |

---

### 2. StoreRegistrationScreen

**Propósito**: Crear o editar información de tiendas

**Campos del formulario**:
- Logo de la tienda (imagen)
- Nombre de la tienda *
- Categoría * (selector)
- Descripción
- Horario de atención
- Dirección *
- Ubicación en mapa * (selector de coordenadas)

**Validaciones**:
- Nombre y ubicación son obligatorios
- No permite tiendas duplicadas
- Simulación de selector de ubicación en mapa

**Integración futura con Supabase**:
```typescript
// Guardar tienda
const { data, error } = await supabase
  .from('stores')
  .insert([{ ...formData, vendor_id: user.id }]);

// Actualizar tienda
const { data, error } = await supabase
  .from('stores')
  .update(formData)
  .eq('id', storeId);
```

---

### 3. PromotionManagementScreen

**Propósito**: Crear, editar y eliminar promociones

**Características**:
- Lista de promociones con filtros (Todas, Activas, Inactivas, Expiradas)
- Vista previa de métricas básicas (vistas y clics)
- Modal de creación/edición de promociones
- Control de límites según plan (Free: 2, Premium: ilimitado)

**Estados de promoción**:
- **Active**: Publicada y visible para usuarios
- **Inactive**: Creada pero no publicada
- **Expired**: Fecha de finalización pasada

**Formulario de promoción**:
- Tienda asociada
- Título y descripción
- Descuento (%, BOGO, etc.)
- Categoría
- Fechas de inicio y fin
- Visibilidad (Free/Premium users)
- Imagen (opcional)

**Lógica de límites**:
```typescript
const maxPromotions = isPremium ? Infinity : 2;
const activeCount = promotions.filter(p => p.status === 'active').length;
const canAddMore = activeCount < maxPromotions;
```

---

### 4. VendorStatsScreen

**Propósito**: Visualizar métricas de rendimiento (Solo Premium)

**Para usuarios Free**:
- Pantalla de bloqueo con incentivo a upgrade
- Lista de beneficios premium

**Para usuarios Premium**:

**Métricas principales**:
- Total de visualizaciones
- Total de clics
- Usuarios cercanos
- Tasa de conversión (clics/vistas)

**Gráfico de rendimiento semanal**:
- Barras horizontales por día
- Visualizaciones y clics
- Identificación de días de mayor tráfico

**Top 3 promociones**:
- Ranking con medallas (🥇🥈🥉)
- Métricas individuales
- Tasa de conversión por promoción

**Insights automáticos**:
- Sugerencias basadas en datos
- Ejemplo: "Tus promociones tienen mayor rendimiento los viernes"

---

### 5. VendorSettingsScreen

**Propósito**: Configuración de cuenta y plan

**Secciones**:

1. **Información de cuenta**:
   - Avatar del comercio
   - Email
   - Badge de plan (Free/Premium)
   - ID de vendedor

2. **Plan y facturación**:
   - Estado actual del plan
   - Próxima facturación (Premium)
   - Método de pago
   - Historial de facturación
   - Botón de upgrade (Free)

3. **Notificaciones**:
   - Alertas de promociones por expirar
   - Notificaciones de alto rendimiento
   - Alertas de usuarios cercanos

4. **Soporte y legal**:
   - Centro de ayuda
   - Términos y condiciones
   - Política de privacidad

5. **Acciones**:
   - Cerrar sesión

---

## 🔄 Integración con Usuario

### Cambio de Modo

**Usuario → Vendedor**:
```typescript
// En ProfileScreen
<button onClick={() => onNavigate('vendor-dashboard')}>
  Cambiar a Modo Vendedor
</button>
```

**Vendedor → Usuario**:
```typescript
// En VendorDashboardScreen
<Button onClick={() => onNavigate('profile')}>
  ← Volver al Modo Usuario
</Button>
```

### Datos compartidos

El mismo usuario puede operar en ambos modos:
- Como **usuario**: busca y usa ofertas
- Como **vendedor**: crea y gestiona ofertas

---

## 💰 Modelo de Negocio

### Plan Free (Vendedor)
✅ Hasta 2 promociones activas simultáneamente  
✅ Registro de tiendas ilimitado  
✅ Gestión básica de promociones  
❌ Sin estadísticas  
❌ Sin visibilidad prioritaria  

**Precio**: Gratis

### Plan Premium (Vendedor)
✅ Promociones activas ilimitadas  
✅ Estadísticas avanzadas y métricas  
✅ Posicionamiento destacado en mapa  
✅ Promociones exclusivas para usuarios premium  
✅ Soporte prioritario  
✅ Insights automáticos  

**Precio**: $29.99/mes

---

## 🎨 Guía de Estilos

### Colores principales
```css
--orange: #FF6F00     /* Acciones principales */
--purple: #6A1B9A     /* Premium / Destacados */
--background: #F9F9F9 /* Fondo de la app */
```

### Tipografía
- **Familia**: Poppins / Inter
- **Títulos**: Bold
- **Texto regular**: Regular

### Componentes reutilizados
- Shadcn/ui components (Button, Card, Badge, Dialog, etc.)
- Lucide icons
- Responsive mobile-first design

---

## 🔌 Integración con Supabase

### Tablas necesarias

#### `stores`
```sql
CREATE TABLE stores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  logo TEXT,
  schedule TEXT,
  address TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### `vendor_promotions`
```sql
CREATE TABLE vendor_promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
  vendor_id UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  description TEXT,
  discount TEXT NOT NULL,
  image TEXT,
  category TEXT,
  visibility TEXT CHECK (visibility IN ('free', 'premium')),
  start_date DATE,
  end_date DATE NOT NULL,
  status TEXT CHECK (status IN ('active', 'inactive', 'expired')),
  views INTEGER DEFAULT 0,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### `vendor_subscriptions`
```sql
CREATE TABLE vendor_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES auth.users(id),
  plan TEXT CHECK (plan IN ('free', 'premium')),
  status TEXT CHECK (status IN ('active', 'cancelled', 'expired')),
  next_billing_date DATE,
  payment_method TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Funciones de ejemplo

```typescript
// Crear tienda
async function createStore(storeData: Partial<Store>) {
  const { data, error } = await supabase
    .from('stores')
    .insert([{
      ...storeData,
      vendor_id: user.id
    }])
    .select();
  
  return { data, error };
}

// Obtener promociones del vendedor
async function getVendorPromotions(vendorId: string) {
  const { data, error } = await supabase
    .from('vendor_promotions')
    .select('*, stores(*)')
    .eq('vendor_id', vendorId)
    .order('created_at', { ascending: false });
  
  return { data, error };
}

// Incrementar vistas de promoción
async function trackPromotionView(promotionId: string) {
  const { error } = await supabase.rpc('increment_views', {
    promotion_id: promotionId
  });
  
  return { error };
}

// Verificar límite de promociones
async function canCreatePromotion(vendorId: string, isPremium: boolean) {
  if (isPremium) return true;
  
  const { count } = await supabase
    .from('vendor_promotions')
    .select('*', { count: 'exact', head: true })
    .eq('vendor_id', vendorId)
    .eq('status', 'active');
  
  return count < 2;
}
```

---

## 🚀 Próximos Pasos

### Funcionalidades por implementar:

1. **Autenticación real con Supabase**
   - Login/registro diferenciado (usuario vs vendedor)
   - Manejo de roles en `user_metadata`

2. **Gestión de imágenes**
   - Upload de logos de tiendas
   - Upload de imágenes de promociones
   - Supabase Storage integration

3. **Mapa interactivo real**
   - Selector de ubicación con Google Maps / Mapbox
   - Visualización de tiendas en el mapa

4. **Notificaciones push**
   - Alertas de promociones por expirar
   - Notificaciones de alto rendimiento
   - Usuarios cercanos a la tienda

5. **Sistema de pagos**
   - Stripe/PayPal integration
   - Gestión de suscripciones premium
   - Facturación automática

6. **Analytics avanzado**
   - Métricas por hora/día/semana/mes
   - Comparativa entre promociones
   - Heatmap de usuarios
   - Exportación de reportes

7. **Mejoras UX**
   - Confirmaciones visuales (toast notifications)
   - Loading states
   - Error handling mejorado
   - Offline support

---

## 📝 Notas de Desarrollo

### Testing
- Usar el botón "Free/Premium" en la esquina inferior derecha para alternar entre planes
- Datos mock disponibles en `/lib/mockData.ts`
- Estados simulados para todas las funcionalidades

### Variables de estado principales
```typescript
const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
const [isPremium, setIsPremium] = useState(false);
const [selectedStore, setSelectedStore] = useState<any>(null);
```

### Archivos del módulo
```
/components/screens/
  ├── VendorDashboardScreen.tsx
  ├── StoreRegistrationScreen.tsx
  ├── PromotionManagementScreen.tsx
  ├── VendorStatsScreen.tsx
  └── VendorSettingsScreen.tsx

/lib/mockData.ts (extendido con tipos de vendedor)
```

---

## 🤝 Contribución

Para agregar nuevas funcionalidades al módulo de vendedor:

1. Crear nuevos tipos en `/lib/mockData.ts` si es necesario
2. Crear componentes de pantalla en `/components/screens/`
3. Agregar rutas en `App.tsx`
4. Mantener coherencia visual con el sistema de diseño
5. Documentar cambios en este archivo

---

## 📞 Soporte

Para preguntas o problemas con el módulo de vendedor, contactar al equipo de desarrollo de BaratitoApp.

**Versión**: 1.0.0  
**Última actualización**: Octubre 2025
