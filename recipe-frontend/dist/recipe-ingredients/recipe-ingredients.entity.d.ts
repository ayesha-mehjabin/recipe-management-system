import { Recipe } from '../recipe/recipe.entity';
import { Ingredient } from '../ingredients/ingredients.entity';
export declare class RecipeIngredient {
    recipe_id: number;
    ingredient_id: number;
    recipe: Recipe;
    ingredient: Ingredient;
    quantity: number;
    unit: string;
}
