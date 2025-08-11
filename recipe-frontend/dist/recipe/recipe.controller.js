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
exports.RecipeController = void 0;
const common_1 = require("@nestjs/common");
const recipe_ingredients_service_1 = require("../recipe-ingredients/recipe-ingredients.service");
const recipe_service_1 = require("./recipe.service");
const create_recipe_dto_1 = require("./dto/create-recipe.dto");
let RecipeController = class RecipeController {
    recipeIngredientsService;
    recipeService;
    constructor(recipeIngredientsService, recipeService) {
        this.recipeIngredientsService = recipeIngredientsService;
        this.recipeService = recipeService;
    }
    async create(createRecipeDto) {
        return await this.recipeService.createRecipe(createRecipeDto);
    }
    async getAllRecipesWithAllDetails() {
        return this.recipeService.getAllRecipesWithAllDetails();
    }
    async getRecipeWithIngredients() {
        return this.recipeIngredientsService.getRecipeIngredientsWithDetails();
    }
    async search(query) {
        console.log('Received search query:', query);
        try {
            return await this.recipeService.searchRecipes(query);
        }
        catch (error) {
            console.error('Search failed:', error);
            return { message: 'Search failed: ' + error.message };
        }
    }
    async filter(difficulty, tags) {
        return await this.recipeService.filterRecipes(difficulty, tags);
    }
    async getAll(page = 1, limit = 12) {
        return await this.recipeService.getAllRecipes(page, limit);
    }
    async getOne(id) {
        return await this.recipeService.getRecipeById(id);
    }
    async update(id, updateRecipeDto) {
        return await this.recipeService.updateRecipe(id, updateRecipeDto);
    }
    async delete(id) {
        return await this.recipeService.deleteRecipe(id);
    }
};
exports.RecipeController = RecipeController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_recipe_dto_1.CreateRecipeDto]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('with-all-details'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "getAllRecipesWithAllDetails", null);
__decorate([
    (0, common_1.Get)('details'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "getRecipeWithIngredients", null);
__decorate([
    (0, common_1.Get)('/search'),
    __param(0, (0, common_1.Query)('query')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('/filter'),
    __param(0, (0, common_1.Query)('difficulty')),
    __param(1, (0, common_1.Query)('tags')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "filter", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "getOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_recipe_dto_1.CreateRecipeDto]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RecipeController.prototype, "delete", null);
exports.RecipeController = RecipeController = __decorate([
    (0, common_1.Controller)('recipes'),
    __metadata("design:paramtypes", [recipe_ingredients_service_1.RecipeIngredientsService,
        recipe_service_1.RecipeService])
], RecipeController);
//# sourceMappingURL=recipe.controller.js.map