import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { RecipeIngredientsService } from './recipe-ingredients.service';
import { CreateRecipeIngredientDto } from './dto/create-recipe-ingredient.dto';
import { UpdateRecipeIngredientDto } from './dto/update-recipe-ingredient.dto';

@Controller('recipe-ingredients')
export class RecipeIngredientsController {
  constructor(private readonly recipeIngredientsService: RecipeIngredientsService) {}

  @Post()
  create(@Body() createRecipeIngredientDto: CreateRecipeIngredientDto) {
    return this.recipeIngredientsService.create(createRecipeIngredientDto);
  }

  @Get()
  findAll() {
    return this.recipeIngredientsService.findAll();
  }

  // Get ingredients for a specific recipe by recipe ID
  @Get('/recipe/:id')
  async getIngredientsForRecipe(@Param('id') id: number) {
    return this.recipeIngredientsService.getIngredientsForRecipe(id);
  }

  // Get Recipe Ingredient by recipe_id and ingredient_id
  @Get(':recipeId/:ingredientId')
  findOne(@Param('recipeId') recipeId: number, @Param('ingredientId') ingredientId: number) {
    return this.recipeIngredientsService.findOne(recipeId, ingredientId);
  }

  // Update Recipe Ingredient by recipe_id and ingredient_id
  @Put(':recipeId/:ingredientId')
  update(@Param('recipeId') recipeId: number, @Param('ingredientId') ingredientId: number, @Body() updateRecipeIngredientDto: UpdateRecipeIngredientDto) {
    return this.recipeIngredientsService.update(recipeId, ingredientId, updateRecipeIngredientDto);
  }

  // Delete Recipe Ingredient by recipe_id and ingredient_id
  @Delete(':recipeId/:ingredientId')
  remove(@Param('recipeId') recipeId: number, @Param('ingredientId') ingredientId: number) {
    return this.recipeIngredientsService.remove(recipeId, ingredientId);
  }
}
