import { useEffect, useState } from "react";
import API from "../services/api";
import "./RecipeList.css"; // <-- import CSS

function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  const loadRecipes = async () => {
    const res = await API.get("/", { params: { search } });
    setRecipes(res.data);
  };

  useEffect(() => {
    loadRecipes();
  }, [search]);

  return (
    <div className="recipe-list-container">

      <input
        className="search-box"
        placeholder="Search by name or ingredient"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="recipes-grid">
        {recipes.map((r) => (
          <div key={r._id} className="recipe-card">
            <h3 className="recipe-title">{r.name}</h3>
            <p className="recipe-ingredients">{r.ingredients.join(", ")}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default RecipeList;
