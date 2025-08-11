// recipe.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../user/user.entity';  // Assuming user.entity.ts is the user entity file
import { RecipeIngredient } from '../recipe-ingredients/recipe-ingredients.entity';  // Assuming recipe-ingredient.entity.ts is the relationship file
import { DietaryTags } from '../nutrition/entities/dietary-tags.entity';
import { RecipeNutrition } from '../nutrition/entities/recipe-nutrition.entity'; // Import RecipeNutrition entity

@Entity('recipe')
export class Recipe {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  prep_time: number;

  @Column()
  cook_time: number;

  @Column()
  servings: number;

  @Column()
  difficulty: string;

  @ManyToOne(() => User, user => user.recipes, { nullable: true })
  author: User;

  @Column({ default: false })
  featured: boolean;

  @Column("text", { array: true })
  tags: string[];

  @Column({ type: 'varchar', nullable: true })
  image_url: string;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @OneToMany(() => RecipeIngredient, recipeIngredient => recipeIngredient.recipe)
  recipe_ingredients: RecipeIngredient[];  // Add this to define one-to-many relationship with RecipeIngredient

  @OneToMany(() => DietaryTags, dietaryTags => dietaryTags.recipe)
  dietaryTags: DietaryTags[];  // Add this to define one-to-many relationship with DietaryTags

  @OneToMany(() => RecipeNutrition, recipeNutrition => recipeNutrition.recipe)
  recipeNutrition: RecipeNutrition[];  // Add this to define one-to-many relationship with RecipeNutrition
}
