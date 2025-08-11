import { RecipeIngredientsService } from '../recipe-ingredients/recipe-ingredients.service';
import { RecipeService } from './recipe.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
export declare class RecipeController {
    private readonly recipeIngredientsService;
    private readonly recipeService;
    constructor(recipeIngredientsService: RecipeIngredientsService, recipeService: RecipeService);
    create(createRecipeDto: CreateRecipeDto): Promise<import("./recipe.entity").Recipe>;
    getAllRecipesWithAllDetails(): Promise<import("./recipe.entity").Recipe[]>;
    getRecipeWithIngredients(): Promise<import("../recipe-ingredients/recipe-ingredients.entity").RecipeIngredient[]>;
    search(query: string): Promise<import("./recipe.entity").Recipe[] | {
        message: string;
    }>;
    filter(difficulty: string, tags: string[]): Promise<import("./recipe.entity").Recipe[]>;
    getAll(page?: number, limit?: number): Promise<import("./recipe.entity").Recipe[]>;
    getOne(id: string): Promise<import("./recipe.entity").Recipe>;
    update(id: string, updateRecipeDto: CreateRecipeDto): Promise<import("./recipe.entity").Recipe | null>;
    delete(id: string): Promise<void>;
}
