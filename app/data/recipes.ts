
export type Recipe = {
  id: number;
  title: string;
  cuisine: string;
  minutes: number;
  difficulty: string;
  image: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Creamy Garlic Pasta",
    cuisine: "Italian",
    minutes: 25,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    ingredients: [
      "200g pasta",
      "4 garlic cloves",
      "2 tablespoons butter",
      "1/2 cup fresh cream",
      "Salt and black pepper",
      "Grated parmesan cheese",
    ],
    steps: [
      "Boil pasta in salted water until cooked.",
      "Melt butter in a pan and sauté minced garlic.",
      "Add fresh cream, salt and black pepper.",
      "Add the cooked pasta and mix well.",
      "Top with parmesan cheese and serve hot.",
    ],
  },
  {
    id: 2,
    title: "Margherita Pizza",
    cuisine: "Italian",
    minutes: 35,
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    ingredients: [
      "1 pizza base",
      "1/2 cup pizza sauce",
      "1 cup mozzarella cheese",
      "Fresh basil leaves",
      "1 tablespoon olive oil",
    ],
    steps: [
      "Preheat the oven to 220°C.",
      "Spread pizza sauce over the pizza base.",
      "Add mozzarella cheese evenly.",
      "Bake until the crust is golden and cheese melts.",
      "Add fresh basil and olive oil before serving.",
    ],
  },
  {
    id: 3,
    title: "Fresh Vegetable Salad",
    cuisine: "Healthy",
    minutes: 15,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    ingredients: [
      "1 cucumber",
      "2 tomatoes",
      "1 carrot",
      "1 cup lettuce",
      "1 tablespoon lemon juice",
      "Salt and black pepper",
    ],
    steps: [
      "Wash all vegetables thoroughly.",
      "Chop cucumber, tomatoes and carrot.",
      "Add lettuce to a large bowl.",
      "Mix all vegetables together.",
      "Add lemon juice, salt and pepper. Toss and serve.",
    ],
  },
  {
    id: 4,
    title: "Classic Pancakes",
    cuisine: "American",
    minutes: 20,
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
    ingredients: [
      "1 cup all-purpose flour",
      "1 tablespoon sugar",
      "1 teaspoon baking powder",
      "3/4 cup milk",
      "1 egg",
      "2 tablespoons melted butter",
    ],
    steps: [
      "Mix flour, sugar and baking powder in a bowl.",
      "Add milk, egg and melted butter.",
      "Whisk until the batter is smooth.",
      "Pour batter onto a lightly greased pan.",
      "Cook both sides until golden and serve.",
    ],
  },
];

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === Number(id));
}
