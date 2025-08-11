"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NutritionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const recipe_nutrition_entity_1 = require("./entities/recipe-nutrition.entity");
const dietary_tags_entity_1 = require("./entities/dietary-tags.entity");
let NutritionService = class NutritionService {
    recipeNutritionRepository;
    dietaryTagsRepository;
    constructor(recipeNutritionRepository, dietaryTagsRepository) {
        this.recipeNutritionRepository = recipeNutritionRepository;
        this.dietaryTagsRepository = dietaryTagsRepository;
    }
    async getNutritionWithTagsByRecipeId(recipeId) {
        const result = await this.recipeNutritionRepository
            .createQueryBuilder('recipeNutrition')
            .leftJoinAndSelect('recipeNutrition.recipe', 'recipe')
            .leftJoinAndSelect('recipe.dietaryTags', 'dietaryTags')
            .where('recipe.id = :recipeId', { recipeId })
            .getOne();
        return result;
    }
    async createNutrition(createNutritionDto, recipeId) {
        const nutrition = this.recipeNutritionRepository.create({
            recipe: { id: recipeId },
            ...createNutritionDto,
        });
        return this.recipeNutritionRepository.save(nutrition);
    }
    async getAllNutritions() {
        return this.recipeNutritionRepository.find();
    }
    async getAllDietaryTags() {
        return this.dietaryTagsRepository.find();
    }
    async getNutritionByRecipeId(recipeId) {
        return this.recipeNutritionRepository.findOne({
            where: { recipe: { id: recipeId } },
        });
    }
    async updateNutrition(recipeId, updateNutritionDto) {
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
    async deleteNutrition(recipeId) {
        const result = await this.recipeNutritionRepository.delete({
            recipe: { id: recipeId },
        });
        if (result.affected === 0) {
            throw new Error('Nutrition information not found!');
        }
    }
    async createDietaryTag(createDietaryTagsDto, recipeId) {
        const tag = this.dietaryTagsRepository.create({
            recipe: { id: recipeId },
            ...createDietaryTagsDto,
        });
        return this.dietaryTagsRepository.save(tag);
    }
    async getDietaryTagsByRecipeId(recipeId) {
        return this.dietaryTagsRepository.find({
            where: { recipe: { id: recipeId } },
        });
    }
    async updateDietaryTag(recipeId, updateDietaryTagsDto) {
        const tag = await this.dietaryTagsRepository.findOne({
            where: {
                recipe: { id: recipeId },
            },
        });
        if (tag) {
            tag.tag = updateDietaryTagsDto.tag;
            return this.dietaryTagsRepository.save(tag);
        }
        throw new Error('Dietary tag not found for the given recipe!');
    }
    async deleteDietaryTag(recipeId) {
        const result = await this.dietaryTagsRepository.delete({
            recipe: { id: recipeId },
        });
        if (result.affected === 0) {
            throw new Error('Dietary tags not found for the given recipe!');
        }
    }
    async deleteSpecificDietaryTag(recipeId, tag) {
        const tags = await this.dietaryTagsRepository.findOne({
            where: {
                recipe: { id: recipeId },
            },
        });
        if (!tags) {
            throw new Error('Dietary tags not found for the given recipe!');
        }
        const tagList = tags.tag.split(',').map((t) => t.trim());
        if (tagList.includes(tag)) {
            tagList.splice(tagList.indexOf(tag), 1);
            tags.tag = tagList.join(', ');
            await this.dietaryTagsRepository.save(tags);
        }
        else {
            throw new Error('Tag not found in the given recipe!');
        }
    }
};
exports.NutritionService = NutritionService;
exports.NutritionService = NutritionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(recipe_nutrition_entity_1.RecipeNutrition)),
    __param(1, (0, typeorm_1.InjectRepository)(dietary_tags_entity_1.DietaryTags)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], NutritionService);
//# sourceMappingURL=nutrition.service.js.map