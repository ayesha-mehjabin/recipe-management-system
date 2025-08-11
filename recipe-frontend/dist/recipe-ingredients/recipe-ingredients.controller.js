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
exports.RecipeIngredientsController = void 0;
const common_1 = require("@nestjs/common");
const recipe_ingredients_service_1 = require("./recipe-ingredients.service");
const create_recipe_ingredient_dto_1 = require("./dto/create-recipe-ingredient.dto");
const update_recipe_ingredient_dto_1 = require("./dto/update-recipe-ingredient.dto");
let RecipeIngredientsController = class RecipeIngredientsController {
    recipeIngredientsService;
    constructor(recipeIngredientsService) {
        this.recipeIngredientsService = recipeIngredientsService;
    }
    create(createRecipeIngredientDto) {
        return this.recipeIngredientsService.create(createRecipeIngredientDto);
    }
    findAll() {
        return this.recipeIngredientsService.findAll();
    }
    async getIngredientsForRecipe(id) {
        return this.recipeIngredientsService.getIngredientsForRecipe(id);
    }
    findOne(recipeId, ingredientId) {
        return this.recipeIngredientsService.findOne(recipeId, ingredientId);
    }
    update(recipeId, ingredientId, updateRecipeIngredientDto) {
        return this.recipeIngredientsService.update(recipeId, ingredientId, updateRecipeIngredientDto);
    }
    remove(recipeId, ingredientId) {
        return this.recipeIngredientsService.remove(recipeId, ingredientId);
    }
};
exports.RecipeIngredientsController = RecipeIngredientsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_recipe_ingredient_dto_1.CreateRecipeIngredientDto]),
    __metadata("design:returntype", void 0)
], RecipeIngredientsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RecipeIngredientsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('/recipe/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RecipeIngredientsController.prototype, "getIngredientsForRecipe", null);
__decorate([
    (0, common_1.Get)(':recipeId/:ingredientId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Param)('ingredientId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], RecipeIngredientsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':recipeId/:ingredientId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Param)('ingredientId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, update_recipe_ingredient_dto_1.UpdateRecipeIngredientDto]),
    __metadata("design:returntype", void 0)
], RecipeIngredientsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':recipeId/:ingredientId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Param)('ingredientId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], RecipeIngredientsController.prototype, "remove", null);
exports.RecipeIngredientsController = RecipeIngredientsController = __decorate([
    (0, common_1.Controller)('recipe-ingredients'),
    __metadata("design:paramtypes", [recipe_ingredients_service_1.RecipeIngredientsService])
], RecipeIngredientsController);
//# sourceMappingURL=recipe-ingredients.controller.js.map