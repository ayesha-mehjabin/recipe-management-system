import { RecipeIngredientsService } from './recipe-ingredients.service';
import { CreateRecipeIngredientDto } from './dto/create-recipe-ingredient.dto';
import { UpdateRecipeIngredientDto } from './dto/update-recipe-ingredient.dto';
export declare class RecipeIngredientsController {
    private readonly recipeIngredientsService;
    constructor(recipeIngredientsService: RecipeIngredientsService);
    create(createRecipeIngredientDto: CreateRecipeIngredientDto): Promise<import("./recipe-ingredients.entity").RecipeIngredient>;
    findAll(): Promise<import("./recipe-ingredients.entity").RecipeIngredient[]>;
    getIngredientsForRecipe(id: number): Promise<any>;
    findOne(recipeId: number, ingredientId: number): Promise<import("./recipe-ingredients.entity").RecipeIngredient>;
    update(recipeId: number, ingredientId: number, updateRecipeIngredientDto: UpdateRecipeIngredientDto): Promise<import("./recipe-ingredients.entity").RecipeIngredient>;
    remove(recipeId: number, ingredientId: number): Promise<void>;
}
