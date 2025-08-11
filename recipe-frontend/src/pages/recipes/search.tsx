import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

const SearchResultsPage = () => {
  const router = useRouter();
  const { query } = router.query;
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      if (query) {
        try {
          setLoading(true);
          setError(null);
          
          const response = await fetch(
            `http://localhost:3001/recipes/search?query=${encodeURIComponent(query as string)}`
          );
          
          if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
          }
          
          const data = await response.json();
          setResults(data);
        } catch (err) {
          console.error('Error fetching search results:', err);
          setError('Failed to load search results. Please try again.');
        } finally {
          setLoading(false);
        }
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-black">
          Search Results for: <span className="text-[#df321b] font-semibold">{query}</span>
        </h1>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#df321b]"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-xl text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-[#df321b] text-white rounded-lg hover:bg-[#c42a16] font-medium"
            >
              Retry
            </button>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No recipes found. Try a different search term.</p>
            <div className="mt-4">
              <button
                onClick={() => router.push('/recipe')}
                className="px-4 py-2 bg-[#df321b] text-white rounded-lg hover:bg-[#c42a16] font-medium"
              >
                Browse Recipes
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((recipe: any) => (
              <div 
                key={recipe.id} 
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                <div className="w-full h-48 overflow-hidden">
                  <img 
                    src={recipe.image_url} 
                    alt={recipe.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder-recipe.jpg';
                    }}
                  />
                </div>
                <div className="p-4 flex-grow flex flex-col">
                  {/* Title centered */}
                  <h2 className="text-xl font-bold mb-2 text-gray-800 text-center">
                    {recipe.title}
                  </h2>
                  
                  {/* Description fixed to 2 lines */}
                  <p className="text-gray-600 mb-3 line-clamp-2 h-12 overflow-hidden">
                    {recipe.description}
                  </p>
                  
                  {/* Tags centered */}
                  <div className="flex flex-wrap gap-2 mb-3 justify-center">
                    {recipe.tags.map((tag: string, index: number) => (
                      <span 
                        key={index} 
                        className="px-2 py-1 bg-[#f8f1f0] text-[#df321b] rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{recipe.prep_time + recipe.cook_time} mins</span>
                    </div>
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>{recipe.servings} servings</span>
                    </div>
                    <div className="capitalize bg-gray-100 px-2 py-1 rounded">
                      {recipe.difficulty}
                    </div>
                  </div>
                  
                  {/* View Detail link - FULL WIDTH */}
                  <div className="mt-auto">
                    <Link 
                      href={`/recipes/recipe-detail?id=${recipe.id}`}
                      className="block w-full text-center px-4 py-2 bg-[#df321b] text-white rounded-lg hover:bg-[#c42a16] transition-colors font-medium"
                    >
                      View Detail
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;