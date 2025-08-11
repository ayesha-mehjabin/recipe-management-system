import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Put,
  Delete,
  Query,
} from '@nestjs/common';
import { RecipeIngredientsService } from '../recipe-ingredients/recipe-ingredients.service';
import { RecipeService } from './recipe.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';

@Controller('recipes')
export class RecipeController {
  constructor(
    private readonly recipeIngredientsService: RecipeIngredientsService,
    private readonly recipeService: RecipeService, // Inject RecipeService
  ) {}

  @Post()
  async create(@Body() createRecipeDto: CreateRecipeDto) {
    return await this.recipeService.createRecipe(createRecipeDto);
  }

  // Get all recipes with Ingredients, Nutrition, and Dietary Tags
  @Get('with-all-details')
  async getAllRecipesWithAllDetails() {
    return this.recipeService.getAllRecipesWithAllDetails();
  }

  // Get Recipe and related RecipeIngredients with Ingredients details
  @Get('details')
  async getRecipeWithIngredients() {
    return this.recipeIngredientsService.getRecipeIngredientsWithDetails();
  }

  @Get('/search')
  async search(@Query('query') query: string) {
    console.log('Received search query:', query); // Log the query received from the request

    try {
      return await this.recipeService.searchRecipes(query);
    } catch (error) {
      console.error('Search failed:', error); // Log any error that occurs
      return { message: 'Search failed: ' + error.message }; // Returning error message in response
    }
  }

  @Get('/filter')
  async filter(
    @Query('difficulty') difficulty: string,
    @Query('tags') tags: string[], // multiple tag=value allowed in query
  ) {
    return await this.recipeService.filterRecipes(difficulty, tags);
  }

  @Get()
  async getAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 12,
  ) {
    return await this.recipeService.getAllRecipes(page, limit);
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return await this.recipeService.getRecipeById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateRecipeDto: CreateRecipeDto,
  ) {
    return await this.recipeService.updateRecipe(id, updateRecipeDto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.recipeService.deleteRecipe(id);
  }
}
