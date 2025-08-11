// pages/recipes/[id]/ingredients.tsx
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

interface Ingredient {
  ingredient: {
    name: string;
  };
  quantity: string;
  unit: string;
}

interface Recipe {
  title: string;
  image_url: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
}

function RecipeIngredients() {
  const router = useRouter();
  const { id } = router.query;
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    if (id) {
      const fetchIngredients = async () => {
        try {
          setLoading(true);
          setError(null);
          
          // Fetch recipe details
          const recipeResponse = await fetch(`http://localhost:3001/recipes/${id}`);
          if (!recipeResponse.ok) {
            throw new Error('Failed to fetch recipe details');
          }
          const recipeData: Recipe = await recipeResponse.json();
          setRecipe(recipeData);

          // Fetch ingredients
          const ingredientsResponse = await fetch(`http://localhost:3001/recipe-ingredients/recipe/${id}`);
          
          if (!ingredientsResponse.ok) {
            throw new Error('Failed to fetch ingredients');
          }
          
          const ingredientsData: Ingredient[] = await ingredientsResponse.json();
          setIngredients(ingredientsData);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'An unknown error occurred');
        } finally {
          setLoading(false);
        }
      };

      fetchIngredients();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-12 w-12 text-[#df321b] mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading ingredients...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Head>
        <title>{recipe?.title ? `${recipe.title} Ingredients` : 'Recipe Ingredients'}</title>
        <meta name="description" content="View the ingredients for this recipe" />
      </Head>
      
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
        {/* Recipe Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {recipe?.title || 'Recipe Ingredients'}
          </h1>
          <div className="w-24 h-1 bg-[#df321b] mx-auto rounded-full mb-6"></div>
          
          {recipe?.image_url && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 max-w-xs mx-auto mb-8">
              <img 
                src={recipe.image_url} 
                alt={recipe.title} 
                className="w-full h-48 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder.jpg';
                }}
              />
            </div>
          )}
          
          <h2 className="text-2xl font-bold text-gray-700 mb-6">Ingredients List</h2>
        </div>

        {/* Ingredients Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 mb-10">
          {error ? (
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Error Loading Ingredients</h3>
              <p className="text-gray-700 mb-6">{error}</p>
            </div>
          ) : ingredients.length === 0 ? (
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Ingredients Found</h3>
              <p className="text-gray-700 mb-6">
                This recipe doesn't have any ingredients listed yet.
              </p>
            </div>
          ) : (
            <div className="p-6">
              {/* Recipe Info Summary */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Prep Time</p>
                  <p className="font-bold text-gray-800">{recipe?.prep_time || 0} min</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Cook Time</p>
                  <p className="font-bold text-gray-800">{recipe?.cook_time || 0} min</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Servings</p>
                  <p className="font-bold text-gray-800">{recipe?.servings || 0}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Difficulty</p>
                  <p className="font-bold text-gray-800 capitalize">{recipe?.difficulty || '-'}</p>
                </div>
              </div>
              
              {/* Ingredients List */}
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#df321b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                    Required Ingredients
                  </h3>
                  
                  <ul className="space-y-3">
                    {ingredients.map((item, index) => (
                      <li key={index} className="flex items-start border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#df321b] flex items-center justify-center mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div className="ml-4">
                          <span className="font-medium text-gray-800">{item.ingredient.name}</span>
                          <span className="text-gray-600 ml-2">
                            - {item.quantity} {item.unit}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.back()}
            className="btn bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-[1.02] shadow-md flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Recipe
          </button>
          
          <button
            onClick={() => router.push(`/nutrition-and-health/nutrition?id=${id}`)}
            className="btn bg-[#df321b] hover:bg-[#c42c18] text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-[1.02] shadow-md flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            View Nutrition Facts
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeIngredients;