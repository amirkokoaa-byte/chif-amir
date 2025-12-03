import React, { useState } from 'react';
import { COUNTRIES, Recipe } from '../types';
import { generateRecipesByCountry, generateAlternatives } from '../services/geminiService';
import { Loader2, Globe, Clock, Flame, RotateCw, ArrowRight } from 'lucide-react';

const RecipeExplorer: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [loadingAlt, setLoadingAlt] = useState(false);

  const handleCountrySelect = async (country: string) => {
    setSelectedCountry(country);
    setLoading(true);
    setSelectedRecipe(null);
    setRecipes([]);
    const result = await generateRecipesByCountry(country);
    setRecipes(result);
    setLoading(false);
  };

  const handleDislike = async () => {
    if (!selectedRecipe) return;
    setLoadingAlt(true);
    const alternatives = await generateAlternatives(selectedRecipe);
    setRecipes(alternatives);
    setSelectedRecipe(null); // Return to list view with new recipes
    setLoadingAlt(false);
  };

  // Recipe Detail View
  if (selectedRecipe) {
    return (
      <div className="animate-fade-in space-y-6">
        <button 
          onClick={() => setSelectedRecipe(null)}
          className="flex items-center text-amber-400 hover:text-amber-300 transition-colors mb-4 bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm"
        >
          <ArrowRight size={20} className="ml-2" /> العودة للقائمة
        </button>

        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="relative h-72 bg-gray-800">
             <img 
               src={`https://picsum.photos/seed/${selectedRecipe.id}/1200/600`} 
               alt={selectedRecipe.title}
               className="w-full h-full object-cover opacity-90"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
             <div className="absolute bottom-6 right-6">
               <span className="bg-amber-600/90 backdrop-blur text-white text-xs px-3 py-1 rounded-full mb-3 inline-block shadow-lg">
                 {selectedRecipe.country}
               </span>
               <h2 className="text-4xl font-bold text-white drop-shadow-lg">{selectedRecipe.title}</h2>
             </div>
          </div>

          <div className="p-8">
            <p className="text-gray-200 text-lg mb-8 border-r-4 border-amber-500 pr-4 leading-relaxed">
              {selectedRecipe.description}
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-xl font-bold text-amber-400 mb-4 border-b border-white/10 pb-2">المكونات</h3>
                <ul className="space-y-3">
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex justify-between text-gray-300 border-b border-white/5 pb-2 last:border-0">
                      <span>{ing.name}</span>
                      <span className="text-amber-400 font-bold">{ing.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-xl font-bold text-amber-400 mb-4 border-b border-white/10 pb-2">طريقة التحضير</h3>
                <div className="space-y-6">
                  {selectedRecipe.steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-600/20 text-amber-500 flex items-center justify-center font-bold border border-amber-600/30">
                        {i + 1}
                      </span>
                      <p className="text-gray-300 leading-loose mt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-end pt-6 border-t border-white/10">
              <button 
                onClick={handleDislike}
                disabled={loadingAlt}
                className="flex items-center gap-2 text-red-300 hover:text-red-200 border border-red-500/30 bg-red-900/20 px-6 py-3 rounded-xl transition-all hover:bg-red-900/40 backdrop-blur-sm"
              >
                {loadingAlt ? <Loader2 className="animate-spin" /> : <RotateCw size={18} />}
                لم يعجبني هذا - اقترح بدائل
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Country Selection View
  if (!selectedCountry) {
    return (
      <div className="animate-fade-in">
        <h2 className="text-3xl font-bold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600 drop-shadow-sm">استكشف مطابخ العالم</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {COUNTRIES.map((country) => (
            <button
              key={country}
              onClick={() => handleCountrySelect(country)}
              className="group glass-card relative h-40 overflow-hidden rounded-2xl flex flex-col items-center justify-center p-4 hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]"
            >
              <Globe className="text-gray-400 group-hover:text-amber-400 mb-3 transition-colors duration-300" size={32} />
              <span className="text-xl font-bold text-gray-200 group-hover:text-white transition-colors">{country}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Recipe List View
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => setSelectedCountry(null)}
          className="flex items-center text-gray-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-lg"
        >
          <ArrowRight size={20} className="ml-2" /> القائمة الرئيسية
        </button>
        <h2 className="text-3xl font-bold text-amber-500">وصفات {selectedCountry}</h2>
        <div className="w-24"></div> 
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-400 glass-panel rounded-2xl">
          <Loader2 size={48} className="animate-spin mb-4 text-amber-500" />
          <p className="text-lg">جاري استشارة الطهاة...</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <div 
              key={recipe.id}
              onClick={() => setSelectedRecipe(recipe)}
              className="glass-card rounded-2xl overflow-hidden cursor-pointer group hover:shadow-2xl"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={`https://picsum.photos/seed/${recipe.id}/600/400`} 
                  alt={recipe.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs text-amber-400 font-bold border border-white/10">
                  {recipe.calories} سعرة
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-amber-400 transition-colors line-clamp-1">{recipe.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-2 mb-4 leading-relaxed">{recipe.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/10 pt-4">
                  <span className="flex items-center gap-1"><Clock size={14} /> {recipe.prepTime}</span>
                  <span className="flex items-center gap-1"><Flame size={14} /> {recipe.calories} سعرة</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeExplorer;