import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Recipe } from '../recipe/recipe.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column()
  password: string;

  @Column('text', { array: true }) 
  roles: string[];

  @Column({ default: false })
  agreeToTerms: boolean;

  @Column({ nullable: true })
  testColumn?: string;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ type: 'varchar', nullable: true })
  otp: string | null;


  @Column({ type: 'timestamp', nullable: true })
  otpExpiresAt: Date | null;
  
  @OneToMany(() => Recipe, recipe => recipe.author)  // Defining one-to-many relationship with Recipe
  recipes: Recipe[];
}
