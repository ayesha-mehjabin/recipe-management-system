// src/ingredients/ingredients.controller.ts
import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { IngredientsService } from './ingredients.service';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';

@Controller('ingredients')
export class IngredientsController {
  constructor(private readonly ingredientsService: IngredientsService) {}

  // Create new ingredient
  @Post()
  create(@Body() createIngredientDto: CreateIngredientDto) {
    return this.ingredientsService.create(createIngredientDto);
  }

  // Get all ingredients
  @Get()
  findAll() {
    return this.ingredientsService.findAll();
  }

  // Get ingredient by ID
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.ingredientsService.findOne(id);
  }

  // Update ingredient
  @Put(':id')
  update(@Param('id') id: number, @Body() updateIngredientDto: UpdateIngredientDto) {
    return this.ingredientsService.update(id, updateIngredientDto);
  }

  // Delete ingredient
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.ingredientsService.remove(id);
  }
}
