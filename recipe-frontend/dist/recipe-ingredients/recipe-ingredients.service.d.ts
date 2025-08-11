import { Repository } from 'typeorm';
import { RecipeIngredient } from './recipe-ingredients.entity';
import { CreateRecipeIngredientDto } from './dto/create-recipe-ingredient.dto';
import { UpdateRecipeIngredientDto } from './dto/update-recipe-ingredient.dto';
import { Recipe } from '../recipe/recipe.entity';
import { Ingredient } from '../ingredients/ingredients.entity';
export declare class RecipeIngredientsService {
    private recipeIngredientsRepository;
    private recipeRepository;
    private ingredientRepository;
    constructor(recipeIngredientsRepository: Repository<RecipeIngredient>, recipeRepository: Repository<Recipe>, ingredientRepository: Repository<Ingredient>);
    create(createRecipeIngredientDto: CreateRecipeIngredientDto): Promise<RecipeIngredient>;
    getIngredientsForRecipe(recipeId: number): Promise<any>;
    getRecipeIngredientsWithDetails(): Promise<RecipeIngredient[]>;
    findAll(): Promise<RecipeIngredient[]>;
    findOne(recipeId: number, ingredientId: number): Promise<RecipeIngredient>;
    update(recipeId: number, ingredientId: number, updateRecipeIngredientDto: UpdateRecipeIngredientDto): Promise<RecipeIngredient>;
    remove(recipeId: number, ingredientId: number): Promise<void>;
}
