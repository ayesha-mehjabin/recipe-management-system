import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecipeNutrition } from './entities/recipe-nutrition.entity';
import { DietaryTags } from './entities/dietary-tags.entity';
import { CreateNutritionDto } from './dto/create-nutrition.dto';
import { UpdateNutritionDto } from './dto/update-nutrition.dto';
import { CreateDietaryTagsDto } from './dto/create-dietary-tags.dto';
import { UpdateDietaryTagsDto } from './dto/update-dietary-tags.dto';

@Injectable()
export class NutritionService {
  constructor(
    @InjectRepository(RecipeNutrition)
    private recipeNutritionRepository: Repository<RecipeNutrition>,
    @InjectRepository(DietaryTags)
    private dietaryTagsRepository: Repository<DietaryTags>,
  ) {}

  // Get Nutrition and Tags By Recipe ID (JOIN)
  async getNutritionWithTagsByRecipeId(recipeId: number): Promise<any> {
    const result = await this.recipeNutritionRepository
      .createQueryBuilder('recipeNutrition')
      .leftJoinAndSelect('recipeNutrition.recipe', 'recipe')
       .leftJoinAndSelect('recipe.dietaryTags', 'dietaryTags') // Join dietaryTags with recipe
      .where('recipe.id = :recipeId', { recipeId })
      .getOne();

    return result;
  }

  // Create Nutrition
  async createNutrition(
    createNutritionDto: CreateNutritionDto,
    recipeId: number,
  ): Promise<RecipeNutrition> {
    const nutrition = this.recipeNutritionRepository.create({
      recipe: { id: recipeId },
      ...createNutritionDto,
    });
    return this.recipeNutritionRepository.save(nutrition);
  }

  // Get all Nutritions
  async getAllNutritions(): Promise<RecipeNutrition[]> {
    return this.recipeNutritionRepository.find(); // Retrieve all records
  }

  // Get all Dietary Tags
  async getAllDietaryTags(): Promise<DietaryTags[]> {
    return this.dietaryTagsRepository.find(); // Retrieve all dietary tags
  }

  // Get Nutrition By Recipe ID
  async getNutritionByRecipeId(
    recipeId: number,
  ): Promise<RecipeNutrition | null> {
    return this.recipeNutritionRepository.findOne({
      where: { recipe: { id: recipeId } },
    });
  }

  // Update Nutrition
  async updateNutrition(
    recipeId: number,
    updateNutritionDto: UpdateNutritionDto,
  ): Promise<RecipeNutrition> {
    const nutrition = await this.getNutritionByRecipeId(recipeId);
    if (nutrition === null) {
      throw new Error('Nutrition information not found!');
    }

    nutrition.calories = updateNutritionDto.calories ?? nutrition.calories;
    nutrition.protein = updateNutritionDto.protein ?? nutrition.protein;
    nutrition.fat = updateNutritionDto.fat ?? nutrition.fat;
    nutrition.carbs = updateNutritionDto.carbs ?? nutrition.carbs;

    return this.recipeNutritionRepository.save(nutrition);
  }

  // Delete Nutrition
  async deleteNutrition(recipeId: number): Promise<void> {
    const result = await this.recipeNutritionRepository.delete({
      recipe: { id: recipeId },
    });
    if (result.affected === 0) {
      throw new Error('Nutrition information not found!');
    }
  }

  // Create Dietary Tag
  async createDietaryTag(
    createDietaryTagsDto: CreateDietaryTagsDto,
    recipeId: number,
  ): Promise<DietaryTags> {
    const tag = this.dietaryTagsRepository.create({
      recipe: { id: recipeId },
      ...createDietaryTagsDto,
    });
    return this.dietaryTagsRepository.save(tag);
  }

  // Get Dietary Tags By Recipe ID
  async getDietaryTagsByRecipeId(
    recipeId: number,
  ): Promise<DietaryTags[]> {
    return this.dietaryTagsRepository.find({
      where: { recipe: { id: recipeId } },
    });
  }

  // Update Dietary Tag
  async updateDietaryTag(
    recipeId: number,
    updateDietaryTagsDto: UpdateDietaryTagsDto,
  ): Promise<DietaryTags> {
    // Find the existing tag for the given recipeId
    const tag = await this.dietaryTagsRepository.findOne({
      where: {
        recipe: { id: recipeId }, // Find by recipeId
      },
    });

    if (tag) {
      // If the tag exists, update it to the new tag value
      tag.tag = updateDietaryTagsDto.tag; // Update the tag
      return this.dietaryTagsRepository.save(tag); // Save the updated tag
    }

    // If no existing tag is found, return an error message
    throw new Error('Dietary tag not found for the given recipe!');
  }

  // Delete Dietary Tag by recipeId
  async deleteDietaryTag(recipeId: number): Promise<void> {
    // Delete all tags associated with the given recipeId
    const result = await this.dietaryTagsRepository.delete({
      recipe: { id: recipeId },
    });

    if (result.affected === 0) {
      throw new Error('Dietary tags not found for the given recipe!');
    }
  }

  // Delete Specific Dietary Tag by recipeId and tag
  async deleteSpecificDietaryTag(
    recipeId: number,
    tag: string,
  ): Promise<void> {
    // Find the tags for the given recipeId
    const tags = await this.dietaryTagsRepository.findOne({
      where: {
        recipe: { id: recipeId }, // Find by recipeId
      },
    });

    if (!tags) {
      throw new Error('Dietary tags not found for the given recipe!');
    }

    // Split the tags by comma (in case multiple tags are stored as comma-separated)
    const tagList = tags.tag.split(',').map((t) => t.trim()); // Trim spaces

    // Check if the tag exists in the tag list
    if (tagList.includes(tag)) {
      // If found, remove the tag from the list
      tagList.splice(tagList.indexOf(tag), 1);
      tags.tag = tagList.join(', '); // Join the tags back with a comma

      // Save the updated tag list
      await this.dietaryTagsRepository.save(tags);
    } else {
      throw new Error('Tag not found in the given recipe!');
    }
  }
}
