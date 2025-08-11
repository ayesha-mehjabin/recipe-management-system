import { RecipeIngredient } from '../recipe-ingredients/recipe-ingredients.entity';
export declare class Ingredient {
    id: number;
    name: string;
    category: string;
    recipe_ingredients: RecipeIngredient[];
}
