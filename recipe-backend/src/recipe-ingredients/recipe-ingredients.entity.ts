// src/recipe-ingredients/recipe-ingredients.entity.ts
import { Entity, PrimaryColumn, ManyToOne, JoinColumn, Column } from 'typeorm';
import { Recipe } from '../recipe/recipe.entity';  // Correct path to Recipe entity
import { Ingredient } from '../ingredients/ingredients.entity';  // Correct path to Ingredient entity

@Entity('recipe_ingredients')  // Table name in database
export class RecipeIngredient {
  @PrimaryColumn()
  recipe_id: number;

  @PrimaryColumn()
  ingredient_id: number;

  @ManyToOne(() => Recipe, recipe => recipe.recipe_ingredients)
  @JoinColumn({ name: 'recipe_id' })
  recipe: Recipe;

  @ManyToOne(() => Ingredient, ingredient => ingredient.recipe_ingredients)
  @JoinColumn({ name: 'ingredient_id' })
  ingredient: Ingredient;

  @Column('decimal')  // quantity should be decimal to allow float values
  quantity: number;

  @Column()
  unit: string;
}
