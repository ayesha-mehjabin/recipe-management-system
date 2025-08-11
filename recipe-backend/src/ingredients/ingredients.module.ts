// src/ingredients/ingredients.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngredientsController } from './ingredients.controller';
import { IngredientsService } from './ingredients.service';
import { Ingredient } from './ingredients.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ingredient])],  // Ingredient entity এর সাথে সংযোগ
  controllers: [IngredientsController],
  providers: [IngredientsService],
})
export class IngredientsModule {}
