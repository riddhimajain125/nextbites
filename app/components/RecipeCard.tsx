import Link from "next/link";
import { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link 
        href={`/recipe/${recipe.id}`}
        className="recipe-card-link"
    >
        <div className="recipe-card">
        <img src={recipe.image} alt={recipe.title} />

        <div className="recipe-info">
            <span className="cuisine">{recipe.cuisine}</span>

            <h2>{recipe.title}</h2>

            <div className="recipe-meta">
            <span>⏱ {recipe.minutes} min</span>
            <span>{recipe.difficulty}</span>
            </div>
        </div>
        </div>
    </Link>
  );
}
