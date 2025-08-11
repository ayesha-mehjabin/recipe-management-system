// src/ingredients/dto/create-ingredient.dto.ts
import { IsString } from 'class-validator';

export class CreateIngredientDto {
  @IsString()
  name: string;

  @IsString()
  category: string;
}
