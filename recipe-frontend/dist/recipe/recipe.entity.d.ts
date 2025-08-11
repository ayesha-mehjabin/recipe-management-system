import { User } from '../user/user.entity';
import { RecipeIngredient } from '../recipe-ingredients/recipe-ingredients.entity';
import { DietaryTags } from '../nutrition/entities/dietary-tags.entity';
import { RecipeNutrition } from '../nutrition/entities/recipe-nutrition.entity';
export declare class Recipe {
    id: number;
    title: string;
    description: string;
    prep_time: number;
    cook_time: number;
    servings: number;
    difficulty: string;
    author: User;
    featured: boolean;
    tags: string[];
    image_url: string;
    created_at: Date;
    recipe_ingredients: RecipeIngredient[];
    dietaryTags: DietaryTags[];
    recipeNutrition: RecipeNutrition[];
}
