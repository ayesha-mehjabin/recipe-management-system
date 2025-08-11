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
exports.RecipeIngredientsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const recipe_ingredients_entity_1 = require("./recipe-ingredients.entity");
const recipe_entity_1 = require("../recipe/recipe.entity");
const ingredients_entity_1 = require("../ingredients/ingredients.entity");
let RecipeIngredientsService = class RecipeIngredientsService {
    recipeIngredientsRepository;
    recipeRepository;
    ingredientRepository;
    constructor(recipeIngredientsRepository, recipeRepository, ingredientRepository) {
        this.recipeIngredientsRepository = recipeIngredientsRepository;
        this.recipeRepository = recipeRepository;
        this.ingredientRepository = ingredientRepository;
    }
    async create(createRecipeIngredientDto) {
        const recipeIngredient = this.recipeIngredientsRepository.create(createRecipeIngredientDto);
        return await this.recipeIngredientsRepository.save(recipeIngredient);
    }
    async getIngredientsForRecipe(recipeId) {
        const recipeIngredients = await this.recipeIngredientsRepository
            .createQueryBuilder('ri')
            .leftJoinAndSelect('ri.recipe', 'r')
            .leftJoinAndSelect('ri.ingredient', 'i')
            .where('r.id = :recipeId', { recipeId })
            .select(['r.title', 'i.name', 'ri.quantity', 'ri.unit'])
            .getMany();
        return recipeIngredients;
    }
    async getRecipeIngredientsWithDetails() {
        const query = this.recipeIngredientsRepository
            .createQueryBuilder('ri')
            .innerJoinAndSelect('ri.recipe', 'r')
            .innerJoinAndSelect('ri.ingredient', 'i')
            .select([
            'ri.recipe_id',
            'ri.ingredient_id',
            'ri.quantity',
            'ri.unit',
            'r.title',
            'i.name',
            'i.category',
        ]);
        return await query.getMany();
    }
    async findAll() {
        return this.recipeIngredientsRepository.find();
    }
    async findOne(recipeId, ingredientId) {
        const recipeIngredients = await this.recipeIngredientsRepository.find({
            where: { recipe_id: recipeId, ingredient_id: ingredientId },
        });
        if (recipeIngredients.length === 0) {
            throw new common_1.NotFoundException(`RecipeIngredient with recipe_id ${recipeId} and ingredient_id ${ingredientId} not found`);
        }
        return recipeIngredients[0];
    }
    async update(recipeId, ingredientId, updateRecipeIngredientDto) {
        const recipeIngredient = await this.findOne(recipeId, ingredientId);
        await this.recipeIngredientsRepository.update({ recipe_id: recipeId, ingredient_id: ingredientId }, updateRecipeIngredientDto);
        return { ...recipeIngredient, ...updateRecipeIngredientDto };
    }
    async remove(recipeId, ingredientId) {
        const recipeIngredient = await this.findOne(recipeId, ingredientId);
        await this.recipeIngredientsRepository.delete({
            recipe_id: recipeId,
            ingredient_id: ingredientId,
        });
    }
};
exports.RecipeIngredientsService = RecipeIngredientsService;
exports.RecipeIngredientsService = RecipeIngredientsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(recipe_ingredients_entity_1.RecipeIngredient)),
    __param(1, (0, typeorm_1.InjectRepository)(recipe_entity_1.Recipe)),
    __param(2, (0, typeorm_1.InjectRepository)(ingredients_entity_1.Ingredient)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], RecipeIngredientsService);
//# sourceMappingURL=recipe-ingredients.service.js.map