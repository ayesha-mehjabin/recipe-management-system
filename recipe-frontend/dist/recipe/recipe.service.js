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
exports.RecipeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const recipe_entity_1 = require("./recipe.entity");
const recipe_nutrition_entity_1 = require("../nutrition/entities/recipe-nutrition.entity");
const dietary_tags_entity_1 = require("../nutrition/entities/dietary-tags.entity");
let RecipeService = class RecipeService {
    recipeRepository;
    recipeNutritionRepository;
    dietaryTagsRepository;
    constructor(recipeRepository, recipeNutritionRepository, dietaryTagsRepository) {
        this.recipeRepository = recipeRepository;
        this.recipeNutritionRepository = recipeNutritionRepository;
        this.dietaryTagsRepository = dietaryTagsRepository;
    }
    async getAllRecipesWithAllDetails() {
        return await this.recipeRepository
            .createQueryBuilder('recipe')
            .leftJoinAndSelect('recipe.recipe_ingredients', 'recipeIngredients')
            .leftJoinAndSelect('recipe.recipeNutrition', 'recipeNutrition')
            .leftJoinAndSelect('recipe.dietaryTags', 'dietaryTags')
            .getMany();
    }
    async createRecipe(createRecipeDto) {
        const recipe = this.recipeRepository.create(createRecipeDto);
        return await this.recipeRepository.save(recipe);
    }
    async getAllRecipes(page, limit) {
        return await this.recipeRepository.find({
            skip: (page - 1) * limit,
            take: limit,
        });
    }
    async getRecipeById(id) {
        const recipeId = parseInt(id);
        if (isNaN(recipeId)) {
            throw new Error('Invalid ID format');
        }
        const recipe = await this.recipeRepository.findOne({
            where: { id: recipeId },
        });
        if (!recipe) {
            throw new Error('Recipe not found');
        }
        return recipe;
    }
    async updateRecipe(id, updateRecipeDto) {
        const recipeId = parseInt(id);
        await this.recipeRepository.update(recipeId, updateRecipeDto);
        return this.recipeRepository.findOne({ where: { id: recipeId } });
    }
    async deleteRecipe(id) {
        const recipeId = parseInt(id);
        await this.recipeRepository.delete(recipeId);
    }
    async searchRecipes(query) {
        if (!query || query.trim().length === 0) {
            throw new Error('Search query cannot be empty');
        }
        try {
            return await this.recipeRepository
                .createQueryBuilder('recipe')
                .where('LOWER(recipe.title) ILIKE :query', {
                query: `%${query.toLowerCase()}%`,
            })
                .orWhere('LOWER(:query) = ANY (ARRAY(SELECT LOWER(tag) FROM UNNEST(recipe.tags) tag))', { query: query.toLowerCase() })
                .getMany();
        }
        catch (error) {
            console.error('Error while searching recipes:', error);
            throw new Error('Error while searching recipes: ' + error.message);
        }
    }
    async filterRecipes(difficulty, tags) {
        const queryBuilder = this.recipeRepository.createQueryBuilder('recipe');
        if (difficulty) {
            queryBuilder.andWhere('recipe.difficulty = :difficulty', { difficulty });
        }
        if (tags && !Array.isArray(tags)) {
            tags = [tags];
        }
        if (tags && tags.length > 0) {
            queryBuilder.andWhere(`EXISTS (
        SELECT 1 FROM UNNEST(recipe.tags) tag
        WHERE LOWER(tag) = ANY(:tags)
      )`, { tags: tags.map((tag) => tag.toLowerCase()) });
        }
        return await queryBuilder.getMany();
    }
};
exports.RecipeService = RecipeService;
exports.RecipeService = RecipeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(recipe_entity_1.Recipe)),
    __param(1, (0, typeorm_1.InjectRepository)(recipe_nutrition_entity_1.RecipeNutrition)),
    __param(2, (0, typeorm_1.InjectRepository)(dietary_tags_entity_1.DietaryTags)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], RecipeService);
//# sourceMappingURL=recipe.service.js.map