// src/ingredients/ingredients.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ingredient } from './ingredients.entity';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';

@Injectable()
export class IngredientsService {
  constructor(
    @InjectRepository(Ingredient)
    private ingredientsRepository: Repository<Ingredient>,
  ) {}

  // Create a new Ingredient
  async create(createIngredientDto: CreateIngredientDto): Promise<Ingredient> {
    const ingredient = this.ingredientsRepository.create(createIngredientDto);
    return await this.ingredientsRepository.save(ingredient);
  }

  // Get all Ingredients
  async findAll(): Promise<Ingredient[]> {
    return this.ingredientsRepository.find();
  }

  // Get Ingredient by ID
  async findOne(id: number): Promise<Ingredient> {
    const ingredient = await this.ingredientsRepository.findOne({ where: { id } }); // Corrected
    if (!ingredient) {
      throw new NotFoundException(`Ingredient with ID ${id} not found`);
    }
    return ingredient;
  }

  // Update Ingredient
  async update(id: number, updateIngredientDto: UpdateIngredientDto): Promise<Ingredient> {
    const ingredient = await this.findOne(id); // Ensure ingredient exists

    // Update the ingredient by passing values to `set()`
    await this.ingredientsRepository.update(id, updateIngredientDto);

    // Return the updated ingredient
    return { ...ingredient, ...updateIngredientDto }; // Returning updated ingredient
  }

  // Delete Ingredient
  async remove(id: number): Promise<void> {
    const ingredient = await this.findOne(id); // Ensure ingredient exists
    await this.ingredientsRepository.delete(id);
  }
}
