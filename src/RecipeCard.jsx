import React, { useState } from "react";
import "./RecipeCard.css";

export default function RecipeCard({ meal }) {
  const [details, setDetails] = useState(null);

  const handleGetRecipe = async () => {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
      );
      const data = await res.json();
      if (data.meals && data.meals.length > 0) {
        setDetails(data.meals[0]); // open modal
      }
    } catch (err) {
      console.error(err);
    }
  };

  const extractIngredients = (meal) => {
    const list = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim()) {
        list.push(`${ing} - ${measure}`);
      }
    }
    return list;
  };

  return (
    <>
      {/* FRONT CARD */}
      <div className="recipe-card">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h3>{meal.strMeal}</h3>
        <button onClick={handleGetRecipe}>Get Recipe</button>
      </div>

      {/* MODAL (Floating Card) */}
      {details && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{details.strMeal}</h2>
            <p>
              {details.strArea} - {details.strCategory}
            </p>

            <h4>Ingredients:</h4>
            <ul>
              {extractIngredients(details).map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>

            <h4>Instructions:</h4>
            <p className="instructions">
              {details.strInstructions?.slice(0, 400)}...
            </p>

            {details.strYoutube && (
              <button
                onClick={() => window.open(details.strYoutube, "_blank")}
              >
                Watch Video
              </button>
            )}

            <div className="modal-actions">
              <button onClick={() => setDetails(null)}>Back</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
