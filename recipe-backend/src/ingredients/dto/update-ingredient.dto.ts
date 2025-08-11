// src/ingredients/dto/update-ingredient.dto.ts
import { IsString, IsOptional } from 'class-validator';

export class UpdateIngredientDto {
  @IsString()
  @IsOptional()  // Optional flag means this field is not mandatory for update
  name?: string;

  @IsString()
  @IsOptional()
  category?: string;
}
