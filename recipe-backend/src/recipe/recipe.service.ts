import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, In, DataSource } from 'typeorm';
import { Recipe } from './recipe.entity';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { RecipeNutrition } from '../nutrition/entities/recipe-nutrition.entity';  // Import RecipeNutrition entity
import { DietaryTags } from '../nutrition/entities/dietary-tags.entity';  // Import DietaryTags entity

@Injectable()
export class RecipeService {
  constructor(
    @InjectRepository(Recipe)
    private recipeRepository: Repository<Recipe>,
    @InjectRepository(RecipeNutrition)
    private recipeNutritionRepository: Repository<RecipeNutrition>,
    @InjectRepository(DietaryTags)
    private dietaryTagsRepository: Repository<DietaryTags>,
  ) {}

  // Get all recipes with Ingredients, Nutrition, and Dietary Tags
  async getAllRecipesWithAllDetails(): Promise<Recipe[]> {
    return await this.recipeRepository
      .createQueryBuilder('recipe')
      .leftJoinAndSelect('recipe.recipe_ingredients', 'recipeIngredients')  // Join Recipe Ingredients
      .leftJoinAndSelect('recipe.recipeNutrition', 'recipeNutrition')  // Join Recipe Nutrition
      .leftJoinAndSelect('recipe.dietaryTags', 'dietaryTags')  // Join Dietary Tags
      .getMany();
  }

  // Create a new recipe
  async createRecipe(createRecipeDto: CreateRecipeDto): Promise<Recipe> {
    const recipe = this.recipeRepository.create(createRecipeDto); // Create a new recipe object with image_url
    return await this.recipeRepository.save(recipe); // Save it to DB
  }

  // Get all recipes with pagination
  async getAllRecipes(page: number, limit: number): Promise<Recipe[]> {
    return await this.recipeRepository.find({
      skip: (page - 1) * limit, // Skip the number of records based on page
      take: limit, // Limit the number of records per page
    });
  }

  // Get a single recipe by ID
  async getRecipeById(id: string): Promise<Recipe> {
    const recipeId = parseInt(id); // Convert string id to number

    // Check if recipeId is a valid number
    if (isNaN(recipeId)) {
      throw new Error('Invalid ID format'); // Throw error if id is not a number
    }

    const recipe = await this.recipeRepository.findOne({
      where: { id: recipeId },
    });

    if (!recipe) {
      throw new Error('Recipe not found'); // Handle missing recipe
    }

    return recipe;
  }

  // Update a recipe by ID
  async updateRecipe(
    id: string,
    updateRecipeDto: CreateRecipeDto,
  ): Promise<Recipe | null> {
    const recipeId = parseInt(id); // Convert string id to number
    await this.recipeRepository.update(recipeId, updateRecipeDto); // Use the number type for update
    return this.recipeRepository.findOne({ where: { id: recipeId } }); // Return the updated recipe
  }

  // Delete a recipe by ID
  async deleteRecipe(id: string): Promise<void> {
    const recipeId = parseInt(id); // Convert string id to number
    await this.recipeRepository.delete(recipeId); // Use the number type for deletion
  }

  // Search recipes by title or tags
  // RecipeService - Search for recipes by title or tags
  async searchRecipes(query: string): Promise<Recipe[]> {
    if (!query || query.trim().length === 0) {
      throw new Error('Search query cannot be empty');
    }

    try {
      return await this.recipeRepository
        .createQueryBuilder('recipe')
        .where('LOWER(recipe.title) ILIKE :query', {
          query: `%${query.toLowerCase()}%`,
        })
        .orWhere(
          'LOWER(:query) = ANY (ARRAY(SELECT LOWER(tag) FROM UNNEST(recipe.tags) tag))',
          { query: query.toLowerCase() },
        )
        .getMany();
    } catch (error) {
      console.error('Error while searching recipes:', error);
      throw new Error('Error while searching recipes: ' + error.message);
    }
  }

  // Filter recipes by difficulty or tags
  async filterRecipes(difficulty?: string, tags?: string[]): Promise<Recipe[]> {
    const queryBuilder = this.recipeRepository.createQueryBuilder('recipe');

    // যদি difficulty পাঠানো হয়
    if (difficulty) {
      queryBuilder.andWhere('recipe.difficulty = :difficulty', { difficulty });
    }

    // যদি tags পাঠানো হয় এবং সেটা array না হয় তবে সেটা array তে রূপান্তর করো
    if (tags && !Array.isArray(tags)) {
      tags = [tags]; // একটিমাত্র tag দিলে তা array তে রূপান্তর করা হবে
    }

    // যদি tags পাঠানো হয়
    if (tags && tags.length > 0) {
      // যদি একাধিক tags পাঠানো হয়, তাহলে OR match হবে
      queryBuilder.andWhere(
        `EXISTS (
        SELECT 1 FROM UNNEST(recipe.tags) tag
        WHERE LOWER(tag) = ANY(:tags)
      )`,
        { tags: tags.map((tag) => tag.toLowerCase()) },
      );
    }

    return await queryBuilder.getMany();
  }
}
