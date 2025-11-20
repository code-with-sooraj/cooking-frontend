import AddRecipe from "./components/AddRecipe";
import RecipeList from "./components/RecipeList";
import "./App.css";   // <--- Import CSS

function App() {
  return (
    <div className="app-container">
      <h1 className="main-title">Cooking Community Recipes</h1>

      <AddRecipe />

      <hr className="divider" />

      <RecipeList />
    </div>
  );
}

export default App;
