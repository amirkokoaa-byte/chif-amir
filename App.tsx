import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import RecipeExplorer from './components/RecipeExplorer';
import FridgeChef from './components/FridgeChef';
import DietPlanner from './components/DietPlanner';
import { ViewState } from './types';
import { ChefHat, Refrigerator, CalendarRange } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.RECIPES);

  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-500/30">
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 shadow-2xl inline-flex gap-2">
            <NavButton 
              active={currentView === ViewState.RECIPES} 
              onClick={() => setCurrentView(ViewState.RECIPES)}
              icon={<ChefHat size={20} />}
              label="وصفات عالمية"
            />
            <NavButton 
              active={currentView === ViewState.FRIDGE} 
              onClick={() => setCurrentView(ViewState.FRIDGE)}
              icon={<Refrigerator size={20} />}
              label="طاهي الثلاجة"
            />
            <NavButton 
              active={currentView === ViewState.DIET} 
              onClick={() => setCurrentView(ViewState.DIET)}
              icon={<CalendarRange size={20} />}
              label="مخطط الحمية"
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[600px]">
          {currentView === ViewState.RECIPES && <RecipeExplorer />}
          {currentView === ViewState.FRIDGE && <FridgeChef />}
          {currentView === ViewState.DIET && <DietPlanner />}
        </div>
      </main>

      <Footer />
    </div>
  );
};

// Helper Component for Navigation
interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-8 py-3 rounded-full transition-all duration-300 ${
      active 
        ? 'bg-amber-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.4)] scale-105 font-bold' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="text-sm tracking-wide">{label}</span>
  </button>
);

export default App;