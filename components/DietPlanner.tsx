import React, { useState } from 'react';
import { DietType, DayPlan } from '../types';
import { generateDietDay } from '../services/geminiService';
import { Calendar, TrendingDown, TrendingUp, RefreshCw, Loader2, Utensils } from 'lucide-react';

const DietPlanner: React.FC = () => {
  const [dietType, setDietType] = useState<DietType>('LOSS');
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [dayPlan, setDayPlan] = useState<DayPlan | null>(null);
  const [loading, setLoading] = useState(false);

  // Cache loaded plans to avoid re-fetching
  const [planCache, setPlanCache] = useState<Record<string, DayPlan>>({});

  const fetchPlan = async (day: number, type: DietType) => {
    const key = `${type}-${day}`;
    if (planCache[key]) {
      setDayPlan(planCache[key]);
      return;
    }

    setLoading(true);
    const plan = await generateDietDay(type, day);
    if (plan) {
      setPlanCache(prev => ({ ...prev, [key]: plan }));
      setDayPlan(plan);
    }
    setLoading(false);
  };

  // Initial load or when type changes
  React.useEffect(() => {
    fetchPlan(selectedDay, dietType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dietType, selectedDay]);

  const handleRegenerate = async () => {
      // Clear cache for this day and refetch
      const key = `${dietType}-${selectedDay}`;
      const newCache = {...planCache};
      delete newCache[key];
      setPlanCache(newCache);
      fetchPlan(selectedDay, dietType);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/10 pb-8">
        <div className="text-center md:text-right">
          <h2 className="text-3xl font-bold text-white mb-2">الخطة الشاملة (٣٠ يوم)</h2>
          <p className="text-gray-400">مسارات وجبات منظمة علمياً.</p>
        </div>
        
        <div className="flex bg-black/40 p-1 rounded-xl mt-6 md:mt-0 border border-white/5 backdrop-blur-sm">
          <button
            onClick={() => setDietType('LOSS')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              dietType === 'LOSS' ? 'bg-amber-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <TrendingDown size={18} /> إنقاص الوزن
          </button>
          <button
            onClick={() => setDietType('GAIN')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              dietType === 'GAIN' ? 'bg-amber-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <TrendingUp size={18} /> زيادة الوزن
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Day Selector Sidebar */}
        <div className="lg:col-span-1">
            <h3 className="text-amber-500 font-bold mb-4 flex items-center gap-2 text-lg"><Calendar size={20}/> اختر اليوم</h3>
            <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                    <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`aspect-square rounded-lg border flex items-center justify-center font-bold text-sm transition-all ${
                            selectedDay === day 
                            ? 'bg-amber-600 border-amber-500 text-white shadow-[0_0_10px_rgba(245,158,11,0.5)] scale-105' 
                            : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-amber-500/30'
                        }`}
                    >
                        {day}
                    </button>
                ))}
            </div>
        </div>

        {/* Plan Content */}
        <div className="lg:col-span-3">
            <div className="glass-panel rounded-2xl p-8 min-h-[500px] relative">
                {loading ? (
                     <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
                        <Loader2 size={48} className="animate-spin mb-4 text-amber-500" />
                        <p className="text-lg">جاري بناء خطة اليوم {selectedDay}...</p>
                     </div>
                ) : dayPlan ? (
                    <div className="animate-fade-in">
                        <div className="flex justify-between items-start mb-10 border-b border-white/10 pb-6">
                            <div>
                                <h3 className="text-4xl font-bold text-white mb-2 drop-shadow-md">اليوم {dayPlan.day}</h3>
                                <p className="text-amber-500/80 uppercase tracking-widest text-sm font-bold">
                                    {dietType === 'LOSS' ? 'بروتوكول عجز السعرات الحرارية' : 'بروتوكول تضخيم العضلات'}
                                </p>
                            </div>
                            <button 
                                onClick={handleRegenerate}
                                className="text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-2 text-sm bg-white/5 px-4 py-2 rounded-lg"
                            >
                                <RefreshCw size={16} /> تغيير الوجبات
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Breakfast */}
                            <MealCard title="الإفطار" meal={dayPlan.meals.breakfast} />
                            
                            {/* Snack 1 (Loss Only) */}
                            {dayPlan.meals.snack1 && <MealCard title="وجبة خفيفة صباحية" meal={dayPlan.meals.snack1} isSnack />}
                            
                            {/* Lunch */}
                            <MealCard title="الغداء" meal={dayPlan.meals.lunch} />
                            
                            {/* Snack 2 (Loss Only) */}
                            {dayPlan.meals.snack2 && <MealCard title="وجبة خفيفة مسائية" meal={dayPlan.meals.snack2} isSnack />}
                            
                            {/* Dinner */}
                            <MealCard title="العشاء" meal={dayPlan.meals.dinner} />
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-red-400">
                        فشل تحميل الخطة. يرجى المحاولة مرة أخرى.
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

const MealCard: React.FC<{ title: string, meal: { name: string, calories: number, description: string }, isSnack?: boolean }> = ({ title, meal, isSnack }) => (
    <div className={`p-6 rounded-xl border transition-all hover:bg-white/5 ${isSnack ? 'bg-white/5 border-dashed border-white/10' : 'glass-card border-transparent'}`}>
        <div className="flex justify-between items-center mb-3">
            <h4 className={`font-bold ${isSnack ? 'text-gray-400 text-sm' : 'text-amber-500 text-lg'}`}>{title}</h4>
            <span className="text-xs font-bold text-gray-300 bg-white/10 px-3 py-1 rounded-full">{meal.calories} سعرة</span>
        </div>
        <div className="flex gap-4 items-start">
            <div className={`mt-1 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center shadow-lg ${isSnack ? 'w-10 h-10' : 'w-14 h-14'}`}>
                <Utensils size={isSnack ? 16 : 24} className="text-gray-400" />
            </div>
            <div>
                <h5 className="text-white font-bold text-lg mb-1">{meal.name}</h5>
                <p className="text-gray-400 text-sm leading-relaxed">{meal.description}</p>
            </div>
        </div>
    </div>
);

export default DietPlanner;