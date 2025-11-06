import Link from "next/link";

const recipes = [
  { title: "Spaghetti Carbonara", slug: "spaghetti-carbonara" },
  { title: "Chocolate Chip Cookies", slug: "chocolate-chip-cookies" },
  { title: "Chicken Tikka Masala", slug: "chicken-tikka-masala" },
];

export default function RecipesListPage() {
  return (
    <main>
      <h1>Recipes List</h1>
      <div className="flex flex-col gap-4">
        <p>These are the recipes that I like. click one of them to go to their recipes page.</p>
        <ul>
            {recipes.map((recipe) => (
            <li key={recipe.slug}>
                <Link href={`/recipes/${recipe.slug}`}>{recipe.title}</Link>
            </li>
            ))}
        </ul>
      </div>
    </main>
  );
}