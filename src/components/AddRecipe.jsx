import { useState } from "react";
import API from "../services/api";
import "./AddRecipe.css";   // <-- Import CSS

function AddRecipe() {
  const [form, setForm] = useState({
    name: "",
    ingredients: "",
    steps: "",
    image: "",
    category: "",
    cookingTime: ""
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    const data = { 
      ...form, 
      ingredients: form.ingredients.split(",") 
    };
    await API.post("/add", data);
    alert("Recipe Added!");
  };

  return (
    <div className="add-recipe-container">
      <h2 className="title">Add Recipe</h2>

      <input 
        name="name" 
        className="input-box"
        onChange={handleChange} 
        placeholder="Recipe Name" 
      />

      <input 
        name="ingredients" 
        className="input-box"
        onChange={handleChange} 
        placeholder="Ingredients (comma separated)" 
      />

      <textarea 
        name="steps" 
        className="textarea-box"
        onChange={handleChange} 
        placeholder="Steps"
      />

      <button className="submit-btn" onClick={submit}>Submit</button>
    </div>
  );
}

export default AddRecipe;
