// src/recipe-ingredients/recipe-ingredients.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecipeIngredient } from './recipe-ingredients.entity';
import { CreateRecipeIngredientDto } from './dto/create-recipe-ingredient.dto';
import { UpdateRecipeIngredientDto } from './dto/update-recipe-ingredient.dto';
import { Recipe } from '../recipe/recipe.entity';
import { Ingredient } from '../ingredients/ingredients.entity';

@Injectable()
export class RecipeIngredientsService {
  constructor(
    @InjectRepository(RecipeIngredient)
    private recipeIngredientsRepository: Repository<RecipeIngredient>,
    @InjectRepository(Recipe)
    private recipeRepository: Repository<Recipe>,
    @InjectRepository(Ingredient)
    private ingredientRepository: Repository<Ingredient>,
  ) {}

  // Create a new Recipe Ingredient
  async create(
    createRecipeIngredientDto: CreateRecipeIngredientDto,
  ): Promise<RecipeIngredient> {
    const recipeIngredient = this.recipeIngredientsRepository.create(
      createRecipeIngredientDto,
    );
    return await this.recipeIngredientsRepository.save(recipeIngredient);
  }

  // Get all ingredients and their quantities for a specific recipe
  async getIngredientsForRecipe(recipeId: number): Promise<any> {
    const recipeIngredients = await this.recipeIngredientsRepository
      .createQueryBuilder('ri')
      .leftJoinAndSelect('ri.recipe', 'r')
      .leftJoinAndSelect('ri.ingredient', 'i')
      .where('r.id = :recipeId', { recipeId })
      .select(['r.title', 'i.name', 'ri.quantity', 'ri.unit'])
      .getMany();

    return recipeIngredients;
  }

  // Get Recipe Ingredients with Recipe and Ingredient details
  async getRecipeIngredientsWithDetails() {
    const query = this.recipeIngredientsRepository
      .createQueryBuilder('ri')
      .innerJoinAndSelect('ri.recipe', 'r') // Join with Recipe table
      .innerJoinAndSelect('ri.ingredient', 'i') // Join with Ingredient table
      .select([
        'ri.recipe_id',
        'ri.ingredient_id',
        'ri.quantity',
        'ri.unit',
        'r.title',
        'i.name',
        'i.category',
      ]);

    return await query.getMany();
  }

  // Get all Recipe Ingredients
  async findAll(): Promise<RecipeIngredient[]> {
    return this.recipeIngredientsRepository.find();
  }

  // Get Recipe Ingredient by recipe_id and ingredient_id
  async findOne(
    recipeId: number,
    ingredientId: number,
  ): Promise<RecipeIngredient> {
    const recipeIngredients = await this.recipeIngredientsRepository.find({
      where: { recipe_id: recipeId, ingredient_id: ingredientId },
    });
    if (recipeIngredients.length === 0) {
      throw new NotFoundException(
        `RecipeIngredient with recipe_id ${recipeId} and ingredient_id ${ingredientId} not found`,
      );
    }
    return recipeIngredients[0]; // Return the first element (since we are expecting a single record)
  }

  // Update Recipe Ingredient
  async update(
    recipeId: number,
    ingredientId: number,
    updateRecipeIngredientDto: UpdateRecipeIngredientDto,
  ): Promise<RecipeIngredient> {
    const recipeIngredient = await this.findOne(recipeId, ingredientId); // Ensure ingredient exists
    await this.recipeIngredientsRepository.update(
      { recipe_id: recipeId, ingredient_id: ingredientId },
      updateRecipeIngredientDto,
    );

    // Return the updated ingredient
    return { ...recipeIngredient, ...updateRecipeIngredientDto };
  }

  // Delete Recipe Ingredient
  async remove(recipeId: number, ingredientId: number): Promise<void> {
    const recipeIngredient = await this.findOne(recipeId, ingredientId); // Ensure ingredient exists
    await this.recipeIngredientsRepository.delete({
      recipe_id: recipeId,
      ingredient_id: ingredientId,
    });
  }
}
