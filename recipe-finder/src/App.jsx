import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);

  const searchRecipe = async () => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );
    const data = await response.json();
    setRecipes(data.meals || []);
    setSelected(null);
  };

  return (
    <div className="container">
      <h1>🍲 Recipe Finder</h1>

      <input
        type="text"
        placeholder="Search recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchRecipe}>Search</button>

      {/* Recipe List */}
      <div className="grid">
        {recipes.map((meal) => (
          <div key={meal.idMeal} className="card" onClick={() => setSelected(meal)}>
            <img src={meal.strMealThumb} />
            <h3>{meal.strMeal}</h3>
          </div>
        ))}
      </div>

      {/* Recipe Details */}
      {selected && (
        <div className="details">
          <h2>{selected.strMeal}</h2>
          <img src={selected.strMealThumb} />
          <p>{selected.strInstructions}</p>
        </div>
      )}
    </div>
  );
}

export default App;
