import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

// --- STYLED SUB-PAGES ---
function Explore({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, filteredRecipes, handleAddToCalendar, DAYS_OF_WEEK }) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Search & Filter Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800/60">
        <div className="max-w-3xl">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-2">What are we cooking this week?</h2>
          <p className="text-slate-400 text-xs md:text-sm mb-6">Search culinary sets or filter based on your current macro-diet milestones.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="md:col-span-2 relative">
            <span className="absolute left-4 top-3.5 text-slate-400 text-sm">🔍</span>
            <input 
              type="text" 
              placeholder="Search ingredients, dishes, or tags..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white text-sm transition-all placeholder:text-slate-500"
            />
          </div>
          <div>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white text-sm transition-all appearance-none cursor-pointer"
            >
              <option value="All">All Dietary Profiles</option>
              <option value="Vegetarian">🌱 Vegetarian</option>
              <option value="Low-Carb">🥩 Low-Carb</option>
              <option value="Vegan">🥑 Vegan</option>
              <option value="Keto">🧀 Keto</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recipe Grid View */}
      <div>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Discovered Culinary Sets ({filteredRecipes.length})</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <div key={recipe.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="p-6">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[10px] bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold uppercase tracking-wider">{recipe.category}</span>
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1">⏱️ {recipe.prepTime}</span>
                </div>
                <h4 className="text-lg font-bold mt-4 mb-3 text-slate-900 group-hover:text-indigo-600 transition-colors">{recipe.name}</h4>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {recipe.ingredients.map((ing, i) => (
                    <span key={i} className="text-xs bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-xl text-slate-600 font-medium">{ing}</span>
                  ))}
                </div>
              </div>
              <div className="bg-slate-50/80 p-5 border-t border-slate-100/80">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">Schedule This Meal Box:</span>
                <div className="flex flex-wrap gap-1">
                  {DAYS_OF_WEEK.map(day => (
                    <button 
                      key={day}
                      onClick={() => handleAddToCalendar(day, recipe)}
                      className="flex-1 min-w-[42px] text-[10px] bg-white border border-slate-200/60 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white text-slate-600 font-bold py-1.5 rounded-xl transition-all duration-200 shadow-sm active:scale-95"
                    >
                      {day.substring(0,3)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Calendar({ mealPlan, setMealPlan, handleRemoveFromCalendar, DAYS_OF_WEEK }) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Your Weekly Schedule</h2>
          <p className="text-slate-400 text-xs mt-0.5">Track your custom structured dynamic recipes assigned per day.</p>
        </div>
        <button 
          onClick={() => setMealPlan({Monday:[],Tuesday:[],Wednesday:[],Thursday:[],Friday:[],Saturday:[],Sunday:[]})}
          className="w-full sm:w-auto text-xs bg-red-50 hover:bg-red-100 active:scale-95 text-red-600 font-bold px-4 py-2.5 rounded-xl border border-red-100 transition-all shadow-sm"
        >
          🗑️ Clear Calendar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="bg-white rounded-3xl border border-slate-200/70 min-h-[260px] flex flex-col shadow-sm overflow-hidden bg-gradient-to-b from-white to-slate-50/30">
            <div className="bg-slate-50 p-3.5 border-b border-slate-200/70 text-center">
              <span className="font-bold text-xs text-slate-700 uppercase tracking-widest">{day}</span>
            </div>
            <div className="p-2.5 flex-grow space-y-2 overflow-y-auto">
              {mealPlan[day].length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 opacity-30">
                  <span className="text-lg">🍽️</span>
                  <p className="text-[10px] text-slate-500 font-medium mt-1">Empty</p>
                </div>
              ) : (
                mealPlan[day].map(meal => (
                  <div key={meal.instanceId} className="bg-gradient-to-r from-emerald-50/60 to-teal-50/30 border border-emerald-100/70 rounded-xl p-2.5 flex items-center justify-between text-xs transition-all shadow-sm group hover:border-emerald-300">
                    <span className="font-bold text-emerald-950 truncate pr-2">{meal.name}</span>
                    <button 
                      onClick={() => handleRemoveFromCalendar(day, meal.instanceId)} 
                      className="text-slate-400 hover:text-red-500 font-bold transition-colors w-5 h-5 flex items-center justify-center rounded-full hover:bg-red-50 text-base"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShoppingList({ compileShoppingList }) {
  const shoppingItems = compileShoppingList();
  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 animate-fadeIn">
      <div className="border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-xl font-bold text-slate-900">Automated Grocery Checklist</h2>
        <p className="text-xs text-slate-400 mt-1">Aggregated ingredients calculated automatically from scheduled recipes.</p>
      </div>
      
      {shoppingItems.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <span className="text-3xl block mb-3 opacity-60">🛒</span>
          <p className="text-slate-400 italic text-sm font-medium">Your shopping checklist is currently empty.</p>
          <p className="text-slate-400 text-xs mt-1">Add menu choices inside your search planner tab.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {shoppingItems.map(([ingredient, count]) => (
            <li key={ingredient} className="py-4 flex items-center justify-between group">
              <label className="flex items-center space-x-3.5 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  className="h-5 w-5 rounded-lg border-slate-300 text-emerald-600 focus:ring-emerald-500/30 cursor-pointer accent-emerald-600 w-5 h-5" 
                />
                <span className="text-slate-700 font-semibold text-sm group-hover:text-slate-900 transition-colors line-through-checked">{ingredient}</span>
              </label>
              <span className="text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-100 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                Required for {count} Meal{count > 1 ? 's' : ''}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// --- MAIN WRAPPER CORE ---
// --- STYLISH LIVE IMAGE DATABASE LAYER ---
const INITIAL_RECIPES = [
  { 
    id: 1, 
    name: "Spiced Chickpea Bowl", 
    category: "Vegetarian", 
    ingredients: ["Chickpeas", "Quinoa", "Spinach"], 
    prepTime: "20 mins",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
  },
  { 
    id: 2, 
    name: "Sheet Pan Salmon & Asparagus", 
    category: "Low-Carb", 
    ingredients: ["Salmon", "Asparagus", "Lemon"], 
    prepTime: "25 mins",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80"
  },
  { 
    id: 3, 
    name: "Sweet Potato Black Bean Chili", 
    category: "Vegan", 
    ingredients: ["Black Beans", "Sweet Potato"], 
    prepTime: "40 mins",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  { 
    id: 4, 
    name: "Garlic Butter Chicken Bites", 
    category: "Keto", 
    ingredients: ["Chicken Breast", "Garlic", "Butter"], 
    prepTime: "15 mins",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
  }
];
const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mealPlan, setMealPlan] = useState({ Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [], Sunday: [] });

  const handleAddToCalendar = (day, recipe) => {
    setMealPlan(prev => ({ ...prev, [day]: [...prev[day], { ...recipe, instanceId: Date.now() }] }));
  };

  const handleRemoveFromCalendar = (day, instanceId) => {
    setMealPlan(prev => ({ ...prev, [day]: prev[day].filter(item => item.instanceId !== instanceId) }));
  };

  const compileShoppingList = () => {
    const counts = {};
    Object.values(mealPlan).flat().forEach(recipe => { recipe.ingredients.forEach(ing => { counts[ing] = (counts[ing] || 0) + 1; }); });
    return Object.entries(counts);
  };

  const filteredRecipes = INITIAL_RECIPES.filter(recipe => {
    return (recipe.name.toLowerCase().includes(searchQuery.toLowerCase())) && (selectedCategory === 'All' || recipe.category === selectedCategory);
  });

  return (
    <Router>
      <div className="min-h-screen bg-slate-50/70 text-slate-800 font-sans selection:bg-emerald-200">
        <div className="max-w-6xl mx-auto p-4 md:p-6">
          {/* Header Dashboard Shell */}
          <header className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-slate-100 p-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 sticky top-4 z-50">
            <NavLink to="/" className="text-xl font-black bg-gradient-to-r from-emerald-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
              🥑 SmartPrep UI
            </NavLink>
            <nav className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto">
              <NavLink to="/" className={({ isActive }) => `flex-1 md:flex-initial text-center px-4 py-2 rounded-lg text-xs font-bold transition-all ${isActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>🔍 Find Recipes</NavLink>
              <NavLink to="/calendar" className={({ isActive }) => `flex-1 md:flex-initial text-center px-4 py-2 rounded-lg text-xs font-bold transition-all ${isActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>📅 Schedule</NavLink>
              <NavLink to="/shopping" className={({ isActive }) => `flex-1 md:flex-initial text-center px-4 py-2 rounded-lg text-xs font-bold transition-all ${isActive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>🛒 Grocery List</NavLink>
            </nav>
          </header>

          {/* Core Routes Container */}
          <Routes>
            <Route path="/" element={<Explore searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} filteredRecipes={filteredRecipes} handleAddToCalendar={handleAddToCalendar} DAYS_OF_WEEK={DAYS_OF_WEEK} />} />
            <Route path="/calendar" element={<Calendar mealPlan={mealPlan} setMealPlan={setMealPlan} handleRemoveFromCalendar={handleRemoveFromCalendar} DAYS_OF_WEEK={DAYS_OF_WEEK} />} />
            <Route path="/shopping" element={<ShoppingList compileShoppingList={compileShoppingList} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}