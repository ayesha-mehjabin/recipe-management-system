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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecipeIngredient = void 0;
const typeorm_1 = require("typeorm");
const recipe_entity_1 = require("../recipe/recipe.entity");
const ingredients_entity_1 = require("../ingredients/ingredients.entity");
let RecipeIngredient = class RecipeIngredient {
    recipe_id;
    ingredient_id;
    recipe;
    ingredient;
    quantity;
    unit;
};
exports.RecipeIngredient = RecipeIngredient;
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", Number)
], RecipeIngredient.prototype, "recipe_id", void 0);
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", Number)
], RecipeIngredient.prototype, "ingredient_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => recipe_entity_1.Recipe, recipe => recipe.recipe_ingredients),
    (0, typeorm_1.JoinColumn)({ name: 'recipe_id' }),
    __metadata("design:type", recipe_entity_1.Recipe)
], RecipeIngredient.prototype, "recipe", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ingredients_entity_1.Ingredient, ingredient => ingredient.recipe_ingredients),
    (0, typeorm_1.JoinColumn)({ name: 'ingredient_id' }),
    __metadata("design:type", ingredients_entity_1.Ingredient)
], RecipeIngredient.prototype, "ingredient", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal'),
    __metadata("design:type", Number)
], RecipeIngredient.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], RecipeIngredient.prototype, "unit", void 0);
exports.RecipeIngredient = RecipeIngredient = __decorate([
    (0, typeorm_1.Entity)('recipe_ingredients')
], RecipeIngredient);
//# sourceMappingURL=recipe-ingredients.entity.js.map