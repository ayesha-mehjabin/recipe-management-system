import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/router';

interface Recipe {
  id: number;
  title: string;
  description: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
  tags: string[];
  image_url: string;
}

const RecipeGalleryPage = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [difficulty, setDifficulty] = useState<string>('');
  const [tags, setTags] = useState<string>('');
  const [hasMore, setHasMore] = useState<boolean>(true);
  const router = useRouter();
  const isFetchingRef = useRef<boolean>(false);
  const scrollTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Refs for current state values
  const loadingRef = useRef(loading);
  const hasMoreRef = useRef(hasMore);
  const difficultyRef = useRef(difficulty);
  const tagsRef = useRef(tags);
  const pageRef = useRef(page);
  const recipesRef = useRef(recipes);

  // Update refs on each render
  useEffect(() => {
    loadingRef.current = loading;
    hasMoreRef.current = hasMore;
    difficultyRef.current = difficulty;
    tagsRef.current = tags;
    pageRef.current = page;
    recipesRef.current = recipes;
  });

  const fetchRecipes = useCallback(async () => {
    if (isFetchingRef.current || loadingRef.current || !hasMoreRef.current) return;
    
    isFetchingRef.current = true;
    setLoading(true);

    try {
      const params = new URLSearchParams();
      const currentDifficulty = difficultyRef.current;
      const currentTags = tagsRef.current;
      const currentPage = pageRef.current;

      // Add difficulty if present
      if (currentDifficulty) {
        params.append('difficulty', currentDifficulty);
      }
      
      // Add tags if present (supports both comma and space separated)
      if (currentTags) {
        // Split by commas or spaces
        const tagArray = currentTags.split(/[,\s]+/).filter(tag => tag.trim() !== '');
        tagArray.forEach(tag => {
          params.append('tags', tag.trim());
        });
      }

      const isFiltered = currentDifficulty || currentTags;
      
      let url;
      if (isFiltered) {
        url = `http://localhost:3001/recipes/filter?${params.toString()}`;
      } else {
        params.append('page', currentPage.toString());
        params.append('limit', '9');
        url = `http://localhost:3001/recipes?${params.toString()}`;
      }

      console.log('Fetching URL:', url); // Debug log
      
      const response = await fetch(url);
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch recipes: ${response.status} - ${errorText}`);
      }
      
      const data: Recipe[] = await response.json();
      console.log('Received data:', data); // Debug log
      
      if (isFiltered) {
        setRecipes(data);
        setHasMore(false);
      } else {
        const noMoreData = data.length < 9;
        setRecipes(prev => {
          // When page is 1, replace the list
          if (currentPage === 1) return data;
          
          const existingIds = new Set(prev.map(r => r.id));
          const newData = data.filter(recipe => !existingIds.has(recipe.id));
          return [...prev, ...newData];
        });
        setHasMore(!noMoreData);
      }
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setHasMore(false);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, []);

  // Handle filter changes
  useEffect(() => {
    // Reset state for new filters
    setPage(1);
    setRecipes([]);
    setHasMore(true);
  }, [difficulty, tags]);

  // Fetch recipes when filters or page change
  useEffect(() => {
    // Set refs to current state
    difficultyRef.current = difficulty;
    tagsRef.current = tags;
    pageRef.current = page;
    
    fetchRecipes();
  }, [page, difficulty, tags, fetchRecipes]);

  const handleScroll = useCallback(() => {
    if (scrollTimerRef.current) return;
    
    scrollTimerRef.current = setTimeout(() => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const nearBottom = scrollTop + clientHeight >= scrollHeight - 100;
      
      // Only load more in non-filtered mode
      if (nearBottom && 
          !(difficultyRef.current || tagsRef.current) && 
          !loadingRef.current && 
          hasMoreRef.current
      ) {
        setPage(prev => prev + 1);
      }
      
      scrollTimerRef.current = null;
    }, 100);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, [handleScroll]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'difficulty') {
      setDifficulty(value);
    } else if (name === 'tags') {
      setTags(value);
    }
  };

  const clearFilters = () => {
    setDifficulty('');
    setTags('');
  };

  const handleRecipeDetail = (id: number) => {
    router.push(`/recipes/recipe-detail?id=${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Discover Delicious Recipes
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Explore our collection of hand-picked recipes. Filter by difficulty or tags to find exactly what you're looking for.
          </p>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 mb-10">
          <div className="p-6 sm:p-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#df321b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter Recipes
              </h2>
              
              <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto">
                <div className="w-full md:w-48">
                  <label htmlFor="difficulty" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                    Difficulty:
                  </label>
                  <select
                    name="difficulty"
                    value={difficulty}
                    onChange={handleFilterChange}
                    className="select w-full border-gray-300 focus:border-[#df321b] text-black"
                    style={{ backgroundColor: '#f9fafb' }}
                  >
                    <option value="">All Levels</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                <div className="w-full">
                  <label htmlFor="tags" className="block text-sm font-semibold text-gray-900 mb-1 tracking-wide">
                    Tags (space or comma separated):
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={tags}
                    onChange={handleFilterChange}
                    placeholder="e.g., italian vegetarian"
                    className={`input w-full text-black ${tags ? 'border-gray-300' : 'border-gray-300'} focus:border-[#df321b]`}
                    style={{ backgroundColor: '#f9fafb' }}
                  />
                </div>
                
                {(difficulty || tags) && (
                  <div className="flex items-end">
                    <button
                      onClick={clearFilters}
                      className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition-colors duration-200"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={recipe.image_url || "/placeholder.jpg"}
                  alt={recipe.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/placeholder.jpg';
                  }}
                />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.title}</h3>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {recipe.prep_time + recipe.cook_time} min
                  </div>
                  <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {recipe.servings} servings
                  </div>
                  <div className={`bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full capitalize`}>
                    {recipe.difficulty}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">{recipe.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {recipe.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                  {recipe.tags.length > 3 && (
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      +{recipe.tags.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="mt-auto">
                  <button
                    onClick={() => handleRecipeDetail(recipe.id)}
                    className="btn w-full bg-[#df321b] hover:bg-[#c42c18] text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-[1.02] shadow-md"
                  >
                    View Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="text-center my-12">
            <div className="inline-flex items-center">
              <svg className="animate-spin h-8 w-8 text-[#df321b]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="ml-3 text-lg font-medium text-gray-700">Loading recipes...</span>
            </div>
          </div>
        )}

        {/* No more recipes */}
        {!hasMore && !loading && recipes.length > 0 && (
          <div className="max-w-md mx-auto my-12 bg-white rounded-lg p-6 text-center shadow-sm border border-gray-200">
            <div className="text-gray-700 font-medium">
              You've reached the end of our recipe collection
            </div>
          </div>
        )}

        {/* No recipes found */}
        {!loading && recipes.length === 0 && (
          <div className="max-w-md mx-auto my-12 bg-white rounded-lg p-6 text-center shadow-sm border border-gray-200">
            <div className="text-gray-700 font-medium">
              No recipes found matching your filters
            </div>
            <button 
              onClick={clearFilters}
              className="mt-4 px-4 py-2 bg-[#df321b] hover:bg-[#c42c18] text-white rounded-lg font-medium transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeGalleryPage;