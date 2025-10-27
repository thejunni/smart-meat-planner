import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import IngredientList from './IngredientList';
import RecipeList from './RecipeList';
import MealPlanList from './MealPlanList';
import ShoppingList from './ShoppingList';

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-4">
        <nav className="mb-4">
          <Link className="btn btn-outline-primary me-2" to="/">Resep</Link>
          <Link className="btn btn-outline-primary me-2" to="/meal-plans">Meal Plan</Link>
          <Link className="btn btn-outline-primary me-2" to="/shopping-list">Belanja</Link>
          <Link className="btn btn-success" to="/ingredients">Bahan</Link>
        </nav>

        <Routes>
          <Route path="/" element={<RecipeList />} />
          <Route path="/meal-plans" element={<MealPlanList />} />
          <Route path="/shopping-list" element={<ShoppingList />} />
          <Route path="/ingredients" element={<IngredientList />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
