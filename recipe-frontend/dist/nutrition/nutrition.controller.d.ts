import { NutritionService } from './nutrition.service';
import { CreateNutritionDto } from './dto/create-nutrition.dto';
import { UpdateNutritionDto } from './dto/update-nutrition.dto';
import { CreateDietaryTagsDto } from './dto/create-dietary-tags.dto';
import { UpdateDietaryTagsDto } from './dto/update-dietary-tags.dto';
export declare class NutritionController {
    private nutritionService;
    constructor(nutritionService: NutritionService);
    createNutrition(recipeId: number, createNutritionDto: CreateNutritionDto): Promise<import("./entities/recipe-nutrition.entity").RecipeNutrition>;
    getNutritionWithTags(recipeId: number): Promise<any>;
    getAllNutritions(): Promise<import("./entities/recipe-nutrition.entity").RecipeNutrition[]>;
    getAllDietaryTags(): Promise<import("./entities/dietary-tags.entity").DietaryTags[]>;
    getNutrition(recipeId: number): Promise<import("./entities/recipe-nutrition.entity").RecipeNutrition | null>;
    updateNutrition(recipeId: number, updateNutritionDto: UpdateNutritionDto): Promise<import("./entities/recipe-nutrition.entity").RecipeNutrition>;
    deleteNutrition(recipeId: number): Promise<void>;
    createDietaryTag(recipeId: number, createDietaryTagsDto: CreateDietaryTagsDto): Promise<import("./entities/dietary-tags.entity").DietaryTags>;
    getDietaryTags(recipeId: number): Promise<import("./entities/dietary-tags.entity").DietaryTags[]>;
    updateDietaryTag(recipeId: number, updateDietaryTagsDto: UpdateDietaryTagsDto): Promise<import("./entities/dietary-tags.entity").DietaryTags | {
        message: any;
    }>;
    deleteDietaryTag(recipeId: number): Promise<void | {
        message: any;
    }>;
    deleteSpecificDietaryTag(recipeId: number, tag: string): Promise<void | {
        message: any;
    }>;
}
