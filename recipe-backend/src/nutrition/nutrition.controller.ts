import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { NutritionService } from './nutrition.service';
import { CreateNutritionDto } from './dto/create-nutrition.dto';
import { UpdateNutritionDto } from './dto/update-nutrition.dto';
import { CreateDietaryTagsDto } from './dto/create-dietary-tags.dto';
import { UpdateDietaryTagsDto } from './dto/update-dietary-tags.dto';

@Controller('nutrition')
export class NutritionController {
  constructor(private nutritionService: NutritionService) {}

  // Create Nutrition
  @Post(':recipeId')
  async createNutrition(
    @Param('recipeId') recipeId: number,
    @Body() createNutritionDto: CreateNutritionDto,
  ) {
    return this.nutritionService.createNutrition(createNutritionDto, recipeId);
  }

  // Get Nutrition and Tags By Recipe ID
  @Get(':recipeId/with-tags')
  async getNutritionWithTags(@Param('recipeId') recipeId: number) {
    return this.nutritionService.getNutritionWithTagsByRecipeId(recipeId);
  }

  // Get all Nutritions
  @Get()
  async getAllNutritions() {
    return this.nutritionService.getAllNutritions();
  }

  // Get all Dietary Tags
  @Get('tags')
  async getAllDietaryTags() {
    return this.nutritionService.getAllDietaryTags();
  }

  // Get Nutrition By Recipe ID
  @Get(':recipeId')
  async getNutrition(@Param('recipeId') recipeId: number) {
    return this.nutritionService.getNutritionByRecipeId(recipeId);
  }

  // Update Nutrition
  @Put(':recipeId')
  async updateNutrition(
    @Param('recipeId') recipeId: number,
    @Body() updateNutritionDto: UpdateNutritionDto,
  ) {
    return this.nutritionService.updateNutrition(recipeId, updateNutritionDto);
  }

  // Delete Nutrition
  @Delete(':recipeId')
  async deleteNutrition(@Param('recipeId') recipeId: number) {
    return this.nutritionService.deleteNutrition(recipeId);
  }

  // Create Dietary Tag
  @Post(':recipeId/tags')
  async createDietaryTag(
    @Param('recipeId') recipeId: number,
    @Body() createDietaryTagsDto: CreateDietaryTagsDto,
  ) {
    return this.nutritionService.createDietaryTag(
      createDietaryTagsDto,
      recipeId,
    );
  }

  // Get Dietary Tags By Recipe ID
  @Get(':recipeId/tags')
  async getDietaryTags(@Param('recipeId') recipeId: number) {
    return this.nutritionService.getDietaryTagsByRecipeId(recipeId);
  }

  // Update Dietary Tag
  @Put(':recipeId/tags')
  async updateDietaryTag(
    @Param('recipeId') recipeId: number, // recipeId প্যারামিটার গ্রহণ
    @Body() updateDietaryTagsDto: UpdateDietaryTagsDto, // tag প্যারামিটার গ্রহণ
  ) {
    try {
      return await this.nutritionService.updateDietaryTag(
        recipeId,
        updateDietaryTagsDto,
      );
    } catch (error) {
      // Handle error and send appropriate response
      return { message: error.message };
    }
  }

  // Delete Dietary Tags by recipeId
  @Delete(':recipeId/tags')
  async deleteDietaryTag(
    @Param('recipeId') recipeId: number, // recipeId প্যারামিটার গ্রহণ
  ) {
    try {
      return await this.nutritionService.deleteDietaryTag(recipeId);
    } catch (error) {
      // Handle error and send appropriate response
      return { message: error.message };
    }
  }

  // Delete Specific Dietary Tag by recipeId and tag
  @Delete(':recipeId/tags/:tag')
  async deleteSpecificDietaryTag(
    @Param('recipeId') recipeId: number, // recipeId প্যারামিটার গ্রহণ
    @Param('tag') tag: string, // tag প্যারামিটার গ্রহণ
  ) {
    try {
      return await this.nutritionService.deleteSpecificDietaryTag(
        recipeId,
        tag,
      );
    } catch (error) {
      // Handle error and send appropriate response
      return { message: error.message };
    }
  }
}
