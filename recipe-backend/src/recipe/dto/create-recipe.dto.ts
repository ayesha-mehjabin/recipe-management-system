import { IsString, IsInt, IsArray, IsOptional, IsEnum } from 'class-validator';

enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

export class CreateRecipeDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsInt()
  prep_time: number;

  @IsInt()
  cook_time: number;

  @IsInt()
  servings: number;

  @IsEnum(Difficulty)
  difficulty: Difficulty;

  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @IsOptional()
  @IsString()
  image_url: string;  // Added image_url field for incoming requests
}
