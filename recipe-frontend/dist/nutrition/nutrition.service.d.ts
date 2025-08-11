import { Repository } from 'typeorm';
import { RecipeNutrition } from './entities/recipe-nutrition.entity';
import { DietaryTags } from './entities/dietary-tags.entity';
import { CreateNutritionDto } from './dto/create-nutrition.dto';
import { UpdateNutritionDto } from './dto/update-nutrition.dto';
import { CreateDietaryTagsDto } from './dto/create-dietary-tags.dto';
import { UpdateDietaryTagsDto } from './dto/update-dietary-tags.dto';
export declare class NutritionService {
    private recipeNutritionRepository;
    private dietaryTagsRepository;
    constructor(recipeNutritionRepository: Repository<RecipeNutrition>, dietaryTagsRepository: Repository<DietaryTags>);
    getNutritionWithTagsByRecipeId(recipeId: number): Promise<any>;
    createNutrition(createNutritionDto: CreateNutritionDto, recipeId: number): Promise<RecipeNutrition>;
    getAllNutritions(): Promise<RecipeNutrition[]>;
    getAllDietaryTags(): Promise<DietaryTags[]>;
    getNutritionByRecipeId(recipeId: number): Promise<RecipeNutrition | null>;
    updateNutrition(recipeId: number, updateNutritionDto: UpdateNutritionDto): Promise<RecipeNutrition>;
    deleteNutrition(recipeId: number): Promise<void>;
    createDietaryTag(createDietaryTagsDto: CreateDietaryTagsDto, recipeId: number): Promise<DietaryTags>;
    getDietaryTagsByRecipeId(recipeId: number): Promise<DietaryTags[]>;
    updateDietaryTag(recipeId: number, updateDietaryTagsDto: UpdateDietaryTagsDto): Promise<DietaryTags>;
    deleteDietaryTag(recipeId: number): Promise<void>;
    deleteSpecificDietaryTag(recipeId: number, tag: string): Promise<void>;
}
