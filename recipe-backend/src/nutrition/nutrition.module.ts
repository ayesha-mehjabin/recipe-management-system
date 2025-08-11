import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NutritionController } from './nutrition.controller';
import { NutritionService } from './nutrition.service';
import { RecipeNutrition } from './entities/recipe-nutrition.entity';
import { DietaryTags } from './entities/dietary-tags.entity';
import { Recipe } from '../recipe/recipe.entity';  // Import Recipe Entity

@Module({
  imports: [TypeOrmModule.forFeature([RecipeNutrition, DietaryTags, Recipe])],
  controllers: [NutritionController],
  providers: [NutritionService],
})
export class NutritionModule {}
