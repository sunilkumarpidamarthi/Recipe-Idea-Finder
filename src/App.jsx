import React, { useState } from "react";
import SearchBar from "./SearchBar";
import RecipeCard from "./RecipeCard";

const API_ENDPOINT = "https://www.themealdb.com/api/json/v1/1/filter.php";

export default function RecipeApp() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      const response = await fetch(`${API_ENDPOINT}?i=${encodeURIComponent(query.trim())}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data.meals)) {
        throw new Error("Invalid response data");
      }
      setMeals(data.meals);
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  return (
    
  <div
    style={{
      minHeight: "90vh",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
      fontSize: "30px",
      backgroundImage: "url('/bg.jpg')",   // put your image in public folder
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed",
      backgroundPosition: "center",
      padding: "40px"
    }}
  >
    <h1>Welcome to Recipe Finder..</h1>
    <SearchBar query={query} setQuery={setQuery} handleSearch={handleSearch} />

    {error && <p style={{ color: "red" }}>{error}</p>}

    <div style={{ display: "flex", flexWrap: "wrap", gap: "64px", justifyContent: "center" }}>
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  </div>
);

  
}