// src/recipe-ingredients/dto/create-recipe-ingredient.dto.ts
import { IsInt, IsPositive, IsString } from 'class-validator';

export class CreateRecipeIngredientDto {
  @IsInt()
  @IsPositive()
  recipe_id: number;

  @IsInt()
  @IsPositive()
  ingredient_id: number;

  @IsInt()
  @IsPositive()
  quantity: number;

  @IsString()
  unit: string;
}
