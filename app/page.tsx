import Image from "next/image";
import { recipes } from "./data/recipes";
import RecipeCard from "./components/RecipeCard";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <span className="hero-tag">GOOD FOOD, GOOD MOOD ✨</span>

        <h1>
          Discover your next
          <br />
          <span>favorite bite.</span>
        </h1>

        <p>
          Explore delicious recipes, discover new flavors,
          and find inspiration for your next meal.
        </p>
      </section>

      <section className="recipes-section" id="recipes">
        <div className="section-heading">
          <div>
            <span className="section-tag">HANDPICKED FOR YOU</span>
            <h2>Popular Recipes</h2>
          </div>

          <span className="recipe-count">
            {recipes.length} recipes
          </span>
        </div>

        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </main>
  );
}
