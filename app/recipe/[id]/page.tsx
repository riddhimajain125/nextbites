
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: String(recipe.id),
  }));
}

export const dynamicParams = false;

export default async function RecipeDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link href="/" className="back-link">
        ← Back to recipes
      </Link>

      <div className="detail-header">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="detail-image"
        />

        <div className="detail-info">
          <span className="cuisine">{recipe.cuisine}</span>

          <h1>{recipe.title}</h1>

          <div className="detail-meta">
            <span>⏱ {recipe.minutes} minutes</span>
            <span>{recipe.difficulty}</span>
          </div>
        </div>
      </div>

      <div className="detail-content">
        <section>
          <h2>Ingredients</h2>

          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Cooking Instructions</h2>

          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
