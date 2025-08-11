import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipeIngredient } from './recipe-ingredients.entity';
import { RecipeIngredientsService } from './recipe-ingredients.service';
import { RecipeIngredientsController } from './recipe-ingredients.controller';
import { Recipe } from '../recipe/recipe.entity';
import { Ingredient } from '../ingredients/ingredients.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RecipeIngredient, Recipe, Ingredient])],
  providers: [RecipeIngredientsService], // Make sure it's provided here
  controllers: [RecipeIngredientsController],
  exports: [RecipeIngredientsService], // Export it if you need it in other modules
})
export class RecipeIngredientsModule {}
