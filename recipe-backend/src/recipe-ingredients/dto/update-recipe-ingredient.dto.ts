// src/recipe-ingredients/dto/update-recipe-ingredient.dto.ts
import { IsInt, IsOptional, IsPositive, IsString } from 'class-validator';

export class UpdateRecipeIngredientDto {
  @IsInt()
  @IsOptional()
  @IsPositive()
  recipe_id?: number;

  @IsInt()
  @IsOptional()
  @IsPositive()
  ingredient_id?: number;

  @IsInt()
  @IsOptional()
  @IsPositive()
  quantity?: number;

  @IsString()
  @IsOptional()
  unit?: string;
}
