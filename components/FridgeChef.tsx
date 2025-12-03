import React, { useState } from 'react';
import { generateRecipesFromIngredients } from '../services/geminiService';
import { Recipe } from '../types';
import { Refrigerator, Search, Plus, X, ExternalLink, Loader2, ChefHat } from 'lucide-react';

const FridgeChef: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const addIngredient = () => {
    if (inputVal.trim()) {
      setIngredients([...ingredients, inputVal.trim()]);
      setInputVal('');
    }
  };

  const removeIngredient = (idx: number) => {
    setIngredients(ingredients.filter((_, i) => i !== idx));
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) return;
    setLoading(true);
    setHasSearched(true);
    setSelectedRecipe(null);
    const results = await generateRecipesFromIngredients(ingredients);
    setRecipes(results);
    setLoading(false);
  };

  // Render Recipe Detail Overlay
  if (selectedRecipe) {
      return (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="glass-panel w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl p-8 relative">
                  <button 
                    onClick={() => setSelectedRecipe(null)}
                    className="absolute top-4 left-4 text-gray-400 hover:text-white bg-white/10 p-2 rounded-full transition-colors"
                  >
                      <X size={24} />
                  </button>
                  <h2 className="text-3xl font-bold text-amber-500 mb-2">{selectedRecipe.title}</h2>
                  <p className="text-gray-300 italic mb-6 border-b border-white/10 pb-4">{selectedRecipe.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-white/5 p-6 rounded-xl">
                          <h4 className="font-bold text-white mb-4 text-lg">المكونات</h4>
                          <ul className="list-disc pl-5 text-gray-300 space-y-2 pr-5">
                              {selectedRecipe.ingredients.map((ing, i) => (
                                  <li key={i}>{ing.amount} {ing.name}</li>
                              ))}
                          </ul>
                      </div>
                      <div className="bg-white/5 p-6 rounded-xl">
                           <h4 className="font-bold text-white mb-4 text-lg">طريقة التحضير</h4>
                           <ol className="list-decimal pl-5 text-gray-300 space-y-3 pr-5">
                               {selectedRecipe.steps.map((step, i) => (
                                   <li key={i}>{step}</li>
                               ))}
                           </ol>
                      </div>
                  </div>
              </div>
          </div>
      )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <Refrigerator size={56} className="mx-auto text-amber-500 mb-4 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
        <h2 className="text-4xl font-bold text-white mb-2">ماذا في ثلاجتي؟</h2>
        <p className="text-gray-400 text-lg">أدخل المكونات المتوفرة لديك، وسيقوم الطاهي الذكي بابتكار قائمة طعام لك.</p>
      </div>

      {/* Input Section */}
      <div className="glass-panel p-8 rounded-2xl">
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addIngredient()}
            placeholder="مثال: صدور دجاج، ليمون، ثوم"
            className="flex-1 bg-black/30 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
          />
          <button 
            onClick={addIngredient}
            className="bg-amber-600 hover:bg-amber-500 text-white px-6 rounded-xl transition-colors shadow-lg shadow-amber-900/20"
          >
            <Plus size={28} />
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-8 min-h-[60px] content-start">
          {ingredients.map((ing, i) => (
            <span key={i} className="bg-amber-900/40 border border-amber-600/30 text-amber-200 px-4 py-2 rounded-full text-sm flex items-center gap-2 backdrop-blur-md">
              {ing}
              <button onClick={() => removeIngredient(i)} className="hover:text-white transition-colors"><X size={16} /></button>
            </span>
          ))}
          {ingredients.length === 0 && <span className="text-gray-500 italic text-sm py-2">لم تتم إضافة أي مكونات بعد...</span>}
        </div>

        <button
          onClick={handleSearch}
          disabled={loading || ingredients.length === 0}
          className={`w-full py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 transition-all ${
            loading || ingredients.length === 0 
              ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-500 hover:to-orange-600 text-white shadow-xl shadow-amber-900/30'
          }`}
        >
          {loading ? <Loader2 className="animate-spin" /> : <ChefHat size={24} />}
          ابحث عن وصفات
        </button>
      </div>

      {/* Results Section */}
      {hasSearched && !loading && (
        <div className="animate-fade-in">
          {recipes.length > 0 ? (
            <div className="space-y-4">
               <h3 className="text-2xl font-bold text-amber-400 mb-6 border-b border-white/10 pb-2 inline-block">اقتراحات الطاهي</h3>
               {recipes.map((recipe) => (
                 <div 
                    key={recipe.id}
                    onClick={() => setSelectedRecipe(recipe)}
                    className="glass-card p-6 rounded-xl cursor-pointer flex justify-between items-center group"
                 >
                    <div>
                        <h4 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">{recipe.title}</h4>
                        <p className="text-gray-400 text-sm mt-2">{recipe.description}</p>
                    </div>
                    <div className="text-gray-500 group-hover:-translate-x-2 transition-transform bg-white/5 p-3 rounded-full">
                        ←
                    </div>
                 </div>
               ))}
            </div>
          ) : (
            <div className="text-center py-12 glass-panel rounded-2xl border-dashed border-2 border-white/10">
              <p className="text-xl text-gray-300 mb-4">يبدو أننا لم نتمكن من العثور على تطابق مثالي في قاعدتنا.</p>
              <p className="text-gray-500 mb-8">لكن لا تقلق، عالم الطهي واسع.</p>
              
              <a 
                href={`https://www.supercook.com/#/recipes?ingredients=${ingredients.join('%2C')}`}
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl transition-all border border-white/10"
              >
                <ExternalLink size={20} />
                جرب البحث في SuperCook
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FridgeChef;