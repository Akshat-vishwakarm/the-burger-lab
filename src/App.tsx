import { useCallback, useRef, useState } from 'react';
import { OrderModal } from './components/OrderModal';
import { TopBar } from './components/TopBar';
import { FEATURED_BURGER, type MenuItem } from './data/menuData';
import { useAppRouter } from './hooks/useAppRouter';
import { useBurgerVideoEngine } from './hooks/useBurgerVideoEngine';
import { SCROLL_MILESTONES } from './lib/timelineMapping';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

export function App() {
  const { route, navigate, isTransitioning } = useAppRouter();
  const [progress, setProgress] = useState(0);
  const [pendingMilestone, setPendingMilestone] = useState<number | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [selectedOrderItem, setSelectedOrderItem] = useState<MenuItem>(FEATURED_BURGER);

  const homeScrollHandlerRef = useRef<((targetProgress: number, milestoneIdx?: number) => void) | null>(
    null,
  );

  const { canvasRef, fallbackVideoRef, engineMode, loadPercent, isDecodedReady, drawAtProgress } =
    useBurgerVideoEngine();

  const registerHomeScrollHandler = useCallback(
    (handler: (targetProgress: number, milestoneIdx?: number) => void) => {
      homeScrollHandlerRef.current = handler;
    },
    [],
  );

  const handleSelectMilestone = useCallback((anchor: number) => {
    const idx = SCROLL_MILESTONES.findIndex((m) => m.anchorProgress === anchor);
    homeScrollHandlerRef.current?.(anchor, idx >= 0 ? idx : undefined);
  }, []);

  const handleOpenOrder = useCallback((item: MenuItem = FEATURED_BURGER) => {
    setSelectedOrderItem(item);
    setIsOrderOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#002361] text-white">
      <TopBar
        currentRoute={route}
        onNavigate={navigate}
        progress={progress}
        loadPercent={loadPercent}
        isDecodedReady={isDecodedReady}
        onSelectMilestone={handleSelectMilestone}
        onOpenOrder={() => handleOpenOrder(FEATURED_BURGER)}
      />

      {/* Smooth page transition wrapper across Home (/), About (/about), and Menu (/menu) */}
      <div
        className={`transition-opacity duration-200 ease-out ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {route === '/' && (
          <HomePage
            canvasRef={canvasRef}
            fallbackVideoRef={fallbackVideoRef}
            engineMode={engineMode}
            progress={progress}
            pendingMilestone={pendingMilestone}
            isOrderOpen={isOrderOpen}
            onProgressChange={setProgress}
            onPendingMilestoneChange={setPendingMilestone}
            drawAtProgress={drawAtProgress}
            onOpenOrder={() => handleOpenOrder(FEATURED_BURGER)}
            registerScrollHandler={registerHomeScrollHandler}
          />
        )}

        {route === '/about' && (
          <AboutPage
            onNavigate={navigate}
            onOrderSignature={() => handleOpenOrder(FEATURED_BURGER)}
          />
        )}

        {route === '/menu' && (
          <MenuPage onNavigate={navigate} onOrderItem={handleOpenOrder} />
        )}
      </div>

      <OrderModal
        isOpen={isOrderOpen}
        item={selectedOrderItem}
        onClose={() => setIsOrderOpen(false)}
      />
    </div>
  );
}

export default App;
