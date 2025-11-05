import React from "react";

interface RecipeProps {
    params: { slug: string };
}

const recipe = {
    title: "Spaghetti Carbonara",
    ingredients: [
        "200g spaghetti",
        "100g pancetta or bacon",
        "2 large eggs",
        "50g grated Parmesan cheese",
        "2 cloves garlic, minced",
        "Salt & black pepper",
        "Fresh parsley (optional)"
    ],
    steps: [
        "Cook spaghetti in salted boiling water until al dente.",
        "Fry pancetta/bacon with garlic until crispy.",
        "Beat eggs and mix with Parmesan, salt, and pepper.",
        "Drain spaghetti and combine with pancetta (remove from heat).",
        "Quickly mix in egg and cheese mixture, stirring to create a creamy sauce.",
        "Serve immediately, topped with extra Parmesan and parsley."
    ]
};

export default function RecipePage({ params }: RecipeProps) {
    return (
        <main>
            <h1>{recipe.title}</h1>
            <h2>Ingredients</h2>
            <ul>
                {recipe.ingredients.map((ingredient, idx) => (
                    <li key={idx}>{ingredient}</li>
                ))}
            </ul>
            <h2>Instructions</h2>
            <ol>
                {recipe.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                ))}
            </ol>
        </main>
    );
}