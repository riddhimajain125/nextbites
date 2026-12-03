
export type Recipe = {
  id: number;
  title: string;
  cuisine: string;
  minutes: number;
  difficulty: string;
  image: string;
};

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Creamy Garlic Pasta",
    cuisine: "Italian",
    minutes: 25,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
  },
  {
    id: 2,
    title: "Margherita Pizza",
    cuisine: "Italian",
    minutes: 35,
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
  },
  {
    id: 3,
    title: "Fresh Vegetable Salad",
    cuisine: "Healthy",
    minutes: 15,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
  },
  {
    id: 4,
    title: "Classic Pancakes",
    cuisine: "American",
    minutes: 20,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
  },
];
