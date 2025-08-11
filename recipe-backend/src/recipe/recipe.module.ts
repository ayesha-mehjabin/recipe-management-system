// recipe.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from './recipe.entity';
import { RecipeIngredient } from '../recipe-ingredients/recipe-ingredients.entity';
import { Ingredient } from '../ingredients/ingredients.entity';  // Correct path to Ingredient entity
import { RecipeIngredientsModule } from '../recipe-ingredients/recipe-ingredients.module';
import { RecipeService } from './recipe.service';
import { RecipeController } from './recipe.controller';
import { RecipeNutrition } from '../nutrition/entities/recipe-nutrition.entity';  // Import RecipeNutrition entity
import { DietaryTags } from '../nutrition/entities/dietary-tags.entity';  // Import DietaryTags entity

@Module({
  imports: [
    TypeOrmModule.forFeature([Recipe, RecipeIngredient, Ingredient, RecipeNutrition, DietaryTags]),  // Import RecipeNutrition and DietaryTags repositories
    RecipeIngredientsModule,  // Import RecipeIngredientsModule if needed
  ],
  providers: [RecipeService],
  controllers: [RecipeController],
})
export class RecipeModule {}
