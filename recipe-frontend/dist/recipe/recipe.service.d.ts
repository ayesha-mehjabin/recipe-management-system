import { Repository } from 'typeorm';
import { Recipe } from './recipe.entity';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { RecipeNutrition } from '../nutrition/entities/recipe-nutrition.entity';
import { DietaryTags } from '../nutrition/entities/dietary-tags.entity';
export declare class RecipeService {
    private recipeRepository;
    private recipeNutritionRepository;
    private dietaryTagsRepository;
    constructor(recipeRepository: Repository<Recipe>, recipeNutritionRepository: Repository<RecipeNutrition>, dietaryTagsRepository: Repository<DietaryTags>);
    getAllRecipesWithAllDetails(): Promise<Recipe[]>;
    createRecipe(createRecipeDto: CreateRecipeDto): Promise<Recipe>;
    getAllRecipes(page: number, limit: number): Promise<Recipe[]>;
    getRecipeById(id: string): Promise<Recipe>;
    updateRecipe(id: string, updateRecipeDto: CreateRecipeDto): Promise<Recipe | null>;
    deleteRecipe(id: string): Promise<void>;
    searchRecipes(query: string): Promise<Recipe[]>;
    filterRecipes(difficulty?: string, tags?: string[]): Promise<Recipe[]>;
}
