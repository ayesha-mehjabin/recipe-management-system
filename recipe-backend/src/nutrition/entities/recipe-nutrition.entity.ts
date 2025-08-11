// recipe-nutrition.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Recipe } from '../../recipe/recipe.entity'; // Import Recipe entity

@Entity('recipe_nutrition')
export class RecipeNutrition {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Recipe, recipe => recipe.recipeNutrition)
  @JoinColumn()
  recipe: Recipe;

  @Column('int')
  calories: number;

  @Column('decimal', { precision: 8, scale: 2 })
  protein: number;

  @Column('decimal', { precision: 8, scale: 2 })
  fat: number;

  @Column('decimal', { precision: 8, scale: 2 })
  carbs: number;
}
