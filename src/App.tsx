import { useState, useMemo } from 'react';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { MapViewScreen } from './components/screens/MapViewScreen';
import { OfferListScreen } from './components/screens/OfferListScreen';
import { OfferDetailScreen } from './components/screens/OfferDetailScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { ErrorScreen } from './components/screens/ErrorScreen';
import { SavedOffersScreen } from './components/screens/SavedOffersScreen';
import { FavoriteStoresScreen } from './components/screens/FavoriteStoresScreen';
import { StoreProfileScreen } from './components/screens/StoreProfileScreen';
import { VendorDashboardScreen } from './components/screens/VendorDashboardScreen';
import { StoreRegistrationScreen } from './components/screens/StoreRegistrationScreen';
import { PromotionManagementScreen } from './components/screens/PromotionManagementScreen';
import { VendorStatsScreen } from './components/screens/VendorStatsScreen';
import { VendorSettingsScreen } from './components/screens/VendorSettingsScreen';
import { BottomNav } from './components/BottomNav';
import { mockOffers, type Offer, type Store } from './lib/mockData';

type Screen = 
  | 'welcome'
  | 'login'
  | 'map'
  | 'list'
  | 'detail'
  | 'profile'
  | 'settings'
  | 'notifications'
  | 'saved'
  | 'favorite-stores'
  | 'store-profile'
  | 'error'
  | 'vendor-dashboard'
  | 'store-registration'
  | 'promotion-management'
  | 'vendor-stats'
  | 'vendor-settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [showError, setShowError] = useState(false);
  const [savedOfferIds, setSavedOfferIds] = useState<Set<string>>(new Set(['1', '3'])); // Demo: pre-save some offers
  const [favoriteStoreIds, setFavoriteStoreIds] = useState<Set<string>>(new Set(['s1', 's2'])); // Demo: pre-favorite some stores

  // Get saved offers from mockOffers
  const savedOffers = useMemo(() => {
    return mockOffers.filter(offer => savedOfferIds.has(offer.id));
  }, [savedOfferIds]);

  const navigate = (screen: Screen, data?: any) => {
    if (screen === 'detail' && data) {
      setSelectedOffer(data);
    }
    if (screen === 'store-registration' && data) {
      setSelectedStore(data);
    }
    if (screen === 'store-profile' && data) {
      setSelectedStore(data);
    }
    setCurrentScreen(screen);
  };

  const handleToggleSave = (offerId: string) => {
    setSavedOfferIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(offerId)) {
        newSet.delete(offerId);
      } else {
        newSet.add(offerId);
      }
      return newSet;
    });
  };

  const handleToggleFavoriteStore = (storeId: string) => {
    setFavoriteStoreIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(storeId)) {
        newSet.delete(storeId);
      } else {
        newSet.add(storeId);
      }
      return newSet;
    });
  };

  const handleRetry = () => {
    setShowError(false);
    setCurrentScreen('map');
  };

  const showsBottomNav = ['map', 'list', 'saved', 'notifications', 'profile'].includes(currentScreen);

  if (showError) {
    return <ErrorScreen onRetry={handleRetry} />;
  }

  return (
    <div className="relative">
      {/* User Screens */}
      {currentScreen === 'welcome' && <WelcomeScreen onNavigate={navigate} />}
      {currentScreen === 'login' && <LoginScreen onNavigate={navigate} />}
      {currentScreen === 'map' && <MapViewScreen onNavigate={navigate} savedOfferIds={savedOfferIds} onToggleSave={handleToggleSave} />}
      {currentScreen === 'list' && <OfferListScreen onNavigate={navigate} savedOfferIds={savedOfferIds} onToggleSave={handleToggleSave} />}
      {currentScreen === 'detail' && <OfferDetailScreen offer={selectedOffer} onNavigate={navigate} isSaved={selectedOffer ? savedOfferIds.has(selectedOffer.id) : false} onToggleSave={handleToggleSave} />}
      {currentScreen === 'profile' && <ProfileScreen onNavigate={navigate} savedOffers={savedOffers} />}
      {currentScreen === 'settings' && <SettingsScreen onNavigate={navigate} />}
      {currentScreen === 'notifications' && <NotificationsScreen onNavigate={navigate} />}
      {currentScreen === 'saved' && <SavedOffersScreen savedOffers={savedOffers} onNavigate={navigate} onToggleSave={handleToggleSave} />}
      {currentScreen === 'favorite-stores' && <FavoriteStoresScreen favoriteStoreIds={favoriteStoreIds} onNavigate={navigate} onToggleFavorite={handleToggleFavoriteStore} />}
      {currentScreen === 'store-profile' && <StoreProfileScreen store={selectedStore} onNavigate={navigate} isFavorite={selectedStore ? favoriteStoreIds.has(selectedStore.id) : false} onToggleFavorite={handleToggleFavoriteStore} />}

      {/* Vendor Screens */}
      {currentScreen === 'vendor-dashboard' && <VendorDashboardScreen onNavigate={navigate} />}
      {currentScreen === 'store-registration' && <StoreRegistrationScreen onNavigate={navigate} store={selectedStore} />}
      {currentScreen === 'promotion-management' && <PromotionManagementScreen onNavigate={navigate} />}
      {currentScreen === 'vendor-stats' && <VendorStatsScreen onNavigate={navigate} />}
      {currentScreen === 'vendor-settings' && <VendorSettingsScreen onNavigate={navigate} />}

      {showsBottomNav && (
        <BottomNav activeScreen={currentScreen} onNavigate={navigate} savedCount={savedOfferIds.size} />
      )}

      {/* Dev Tools */}
      <div className="fixed bottom-20 right-4 flex flex-col gap-2">
        <button
          onClick={() => setShowError(!showError)}
          className="px-3 py-1 bg-gray-800 text-white text-xs rounded-full opacity-50 hover:opacity-100"
        >
          Toggle Error
        </button>
      </div>
    </div>
  );
}
