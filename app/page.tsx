import Link from "next/dist/client/link";
import React from "react";

export default function HomePage() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-orange-50">
            <h1 className="text-4xl font-bold mb-4 text-orange-700">My Favorite Recipes</h1>
            <p className="text-lg text-gray-700 mb-8">
                Your welcome to look around. but this is just a recipe app for my favorite meals and snacks.
            </p>
            <div className="flex gap-6">
                <Link
                    href="/recipes"
                    className="px-6 py-3 bg-orange-500 text-white rounded shadow hover:bg-orange-600 transition"
                >
                    View Recipes
                </Link>
                <Link
                    href="#add"
                    className="px-6 py-3 bg-white border border-orange-500 text-orange-500 rounded shadow hover:bg-orange-100 transition"
                >
                    Add New Recipe
                </Link>
            </div>
        </main>
    );
}