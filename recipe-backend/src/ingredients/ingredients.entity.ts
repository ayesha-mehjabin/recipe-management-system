import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RecipeIngredient } from '../recipe-ingredients/recipe-ingredients.entity';  // Correct path to RecipeIngredient entity

@Entity('ingredients')  // Table name in database
export class Ingredient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  category: string;

  // Add the reverse relation here
  @OneToMany(() => RecipeIngredient, recipeIngredient => recipeIngredient.ingredient)
  recipe_ingredients: RecipeIngredient[];  // This will represent all recipe-ingredient pairs related to this ingredient
}
