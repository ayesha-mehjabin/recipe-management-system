import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Recipe } from '../../recipe/recipe.entity'; // Recipe entity import

@Entity('dietary_tags')
export class DietaryTags {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Recipe, recipe => recipe.dietaryTags)
  @JoinColumn()
  recipe: Recipe;

  @Column('varchar', { length: 50 })
  tag: string;
}
