import React, { useState } from "react";
import "./styles.css";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    if (!ingredient.trim()) {
      setError("Please enter an ingredient!");
      setRecipes([]);
      return;
    }
    setError("");
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await response.json();

      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError("No recipes found for that ingredient 😞");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again later!");
    }
  };

  return (
    <div className="app">
      <h1>🍳 Recipe Ideas</h1>
      <p>Enter an ingredient to find delicious recipes!</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="e.g. chicken, egg, tomato..."
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
        />
        <button onClick={fetchRecipes}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="recipes">
        {recipes.map((meal) => (
          <div className="card" key={meal.idMeal}>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
