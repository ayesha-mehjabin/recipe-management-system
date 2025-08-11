// pages/index.tsx
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

interface Recipe {
  id: number;
  title: string;
  description: string;
  image_url: string;
  difficulty: string;
  author?: string;
}

const HomePage = () => {
  const [beefRecipes, setBeefRecipes] = useState<Recipe[]>([]);
  const [chickenRecipes, setChickenRecipes] = useState<Recipe[]>([]);
  const [fishRecipes, setFishRecipes] = useState<Recipe[]>([]);
  const [otherRecipes, setOtherRecipes] = useState<Recipe[]>([]);
  const [recipeOfTheDay, setRecipeOfTheDay] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 12;
  const router = useRouter();

  // Refs for carousels
  const beefRef = useRef<HTMLDivElement | null>(null);
  const chickenRef = useRef<HTMLDivElement | null>(null);
  const fishRef = useRef<HTMLDivElement | null>(null);

  // Fetch recipes
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);

        // Fetch beef recipes
        const beefRes = await fetch(
          "http://localhost:3001/recipes/search?query=beef"
        );
        const beefData = await beefRes.json();
        setBeefRecipes(beefData.slice(0, 8));

        // Fetch chicken recipes
        const chickenRes = await fetch(
          "http://localhost:3001/recipes/search?query=chicken"
        );
        const chickenData = await chickenRes.json();
        setChickenRecipes(chickenData.slice(0, 8));

        // Set recipe of the day
        if (chickenData.length > 0) {
          setRecipeOfTheDay({
            ...chickenData[0],
            title: "Sheet-Pan Chicken Thighs With Spicy Corn",
            description:
              "Spicy jalapeño brine balances sweet corn kernels, which roast on a sheet pan alongside chicken thighs in this simple, summery weeknight meal.",
            author: "Melissa Clark",
          });
        }

        // Fetch fish recipes
        const fishRes = await fetch(
          "http://localhost:3001/recipes/search?query=fish"
        );
        const fishData = await fishRes.json();
        setFishRecipes(fishData.slice(0, 8));

        // Fetch all recipes
        const allRes = await fetch("http://localhost:3001/recipes");
        const allData = await allRes.json();
        setOtherRecipes(allData);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  // Scroll carousels
  const scrollCarousel = (
    direction: "left" | "right",
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    if (ref.current) {
      // Scroll by exactly 4 cards (288px per card + 16px gap)
      const scrollAmount = 4 * (288 + 16);
      ref.current.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Pagination logic
  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = otherRecipes.slice(
    indexOfFirstRecipe,
    indexOfLastRecipe
  );
  const totalPages = Math.ceil(otherRecipes.length / recipesPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRecipeDetail = (id: number) => {
    router.push(`/recipes/recipe-detail?id=${id}`);
  };

  // Function to render pagination buttons
  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage, endPage;

    if (totalPages <= maxVisiblePages) {
      startPage = 1;
      endPage = totalPages;
    } else {
      const maxPagesBeforeCurrent = Math.floor(maxVisiblePages / 2);
      const maxPagesAfterCurrent = Math.ceil(maxVisiblePages / 2) - 1;

      if (currentPage <= maxPagesBeforeCurrent) {
        startPage = 1;
        endPage = maxVisiblePages;
      } else if (currentPage + maxPagesAfterCurrent >= totalPages) {
        startPage = totalPages - maxVisiblePages + 1;
        endPage = totalPages;
      } else {
        startPage = currentPage - maxPagesBeforeCurrent;
        endPage = currentPage + maxPagesAfterCurrent;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-1 mx-1 rounded-full w-10 h-10 flex items-center justify-center ${
            currentPage === i
              ? "bg-[#142850] text-white shadow-md"
              : "bg-white text-[#27496d] hover:bg-gray-100 border border-gray-200"
          } transition-all duration-200`}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex justify-center my-8 items-center">
        <button
          onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 mx-1 rounded-full bg-white text-[#27496d] hover:bg-gray-100 border border-gray-200 disabled:opacity-50 w-10 h-10 flex items-center justify-center shadow-sm"
        >
          &lt;
        </button>

        {pages}

        <button
          onClick={() =>
            handlePageChange(Math.min(totalPages, currentPage + 1))
          }
          disabled={currentPage === totalPages}
          className="px-3 py-1 mx-1 rounded-full bg-white text-[#27496d] hover:bg-gray-100 border border-gray-200 disabled:opacity-50 w-10 h-10 flex items-center justify-center shadow-sm"
        >
          &gt;
        </button>
      </div>
    );
  };

  // Render recipe card component
  const RecipeCard = ({ recipe }: { recipe: Recipe }) => (
    <div className="flex flex-col h-full border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white">
      <div className="w-full h-48 overflow-hidden">
        <img
          src={recipe.image_url || "https://via.placeholder.com/300"}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-bold text-lg mb-2 text-[#222831] text-center">
          {recipe.title}
        </h3>
        <p className="text-[#393e46] mb-4 text-sm line-clamp-2 flex-grow">
          {recipe.description}
        </p>
        <div className="flex justify-between items-center mt-auto">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              recipe.difficulty === "easy"
                ? "bg-[#e8f5e9] text-[#2e7d32]"
                : recipe.difficulty === "medium"
                ? "bg-[#fff8e1] text-[#f57f17]"
                : "bg-[#ffebee] text-[#c62828]"
            }`}
          >
            {recipe.difficulty.charAt(0).toUpperCase() +
              recipe.difficulty.slice(1)}
          </span>
          <button
            onClick={() => handleRecipeDetail(recipe.id)}
            className="py-1 px-3 bg-[#27496d] text-white rounded-md hover:bg-[#0c7b93] transition-colors text-sm shadow-md"
          >
            View Detail
          </button>
        </div>
      </div>
    </div>
  );

  // Carousel component for featured collections
  const RecipeCarousel = ({
    title,
    recipes,
    carouselRef,
  }: {
    title: string;
    recipes: Recipe[];
    carouselRef: React.RefObject<HTMLDivElement | null>;
  }) => (
    <div className="mb-10 relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-[#222831]">{title}</h2>
        <button
          onClick={() => scrollCarousel("right", carouselRef)}
          className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-md border border-gray-200 hover:bg-gray-50 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-[#27496d]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      <div
        ref={carouselRef}
        className="flex overflow-x-auto space-x-4 pb-4 hide-scrollbar scroll-smooth"
      >
        {recipes.map((recipe) => (
          <div key={recipe.id} className="flex-shrink-0 w-72">
            <RecipeCard recipe={recipe} />
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#27496d]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Recipe of the Day */}
        {recipeOfTheDay && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 bg-white p-6 rounded-lg shadow-lg">
            <div className="flex justify-center items-center">
              <img
                src="/assets/recipe.jpg"
                alt={recipeOfTheDay.title}
                className="w-full max-w-[700px] h-[400px] object-cover rounded-xl shadow-md"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[#df321b] text-lg font-semibold">
                Recipe of the day
              </span>
              <h2 className="text-4xl font-serif font-bold my-3 text-black">
                {recipeOfTheDay.title}
              </h2>
              <p className="font-bold text-gray-700">
                By {recipeOfTheDay.author}
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                {recipeOfTheDay.description}
              </p>
            </div>
          </div>
        )}

        <section className="mb-14">
          {/* Fancy centered header */}
          <div className="mb-10">
            <h2 className="text-3xl font-serif font-bold mb-5 text-[#27496d] text-center uppercase tracking-wider">
              FEATURED RECIPE COLLECTIONS
            </h2>
          </div>

          {/* Beef Recipes Collection */}
          <RecipeCarousel
            title="Our Best Beef Recipes"
            recipes={beefRecipes}
            carouselRef={beefRef}
          />

          {/* Chicken Recipes Collection */}
          <RecipeCarousel
            title="Our Best Chicken Recipes"
            recipes={chickenRecipes}
            carouselRef={chickenRef}
          />

          {/* Fish Recipes Collection */}
          <RecipeCarousel
            title="Our Greatest Fish Recipes"
            recipes={fishRecipes}
            carouselRef={fishRef}
          />

          {/* Get the Latest Section */}
          <div className="mt-16">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-2xl font-bold text-[#222831]">
                Get the Latest
              </h2>
              <div className="text-sm text-[#393e46]">
                <span className="font-medium">{otherRecipes.length}</span>{" "}
                recipes
              </div>
            </div>

            <div className="flex items-center justify-end mb-6">
              <span className="text-sm text-[#393e46] mr-2">Sort by</span>
              <select className="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white text-[#393e46] shadow-sm">
                <option>Most Recent</option>
                <option>Most Popular</option>
                <option>Difficulty</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {currentRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

            {/* Results count */}
            <div className="text-sm text-gray-500 mt-6 text-center">
              Showing {indexOfFirstRecipe + 1} -{" "}
              {Math.min(indexOfLastRecipe, otherRecipes.length)} of{" "}
              {otherRecipes.length} recipes
            </div>

            {renderPagination()}
          </div>
        </section>
      </main>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
