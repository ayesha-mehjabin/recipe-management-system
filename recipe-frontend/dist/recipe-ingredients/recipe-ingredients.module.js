"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecipeIngredientsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const recipe_ingredients_entity_1 = require("./recipe-ingredients.entity");
const recipe_ingredients_service_1 = require("./recipe-ingredients.service");
const recipe_ingredients_controller_1 = require("./recipe-ingredients.controller");
const recipe_entity_1 = require("../recipe/recipe.entity");
const ingredients_entity_1 = require("../ingredients/ingredients.entity");
let RecipeIngredientsModule = class RecipeIngredientsModule {
};
exports.RecipeIngredientsModule = RecipeIngredientsModule;
exports.RecipeIngredientsModule = RecipeIngredientsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([recipe_ingredients_entity_1.RecipeIngredient, recipe_entity_1.Recipe, ingredients_entity_1.Ingredient])],
        providers: [recipe_ingredients_service_1.RecipeIngredientsService],
        controllers: [recipe_ingredients_controller_1.RecipeIngredientsController],
        exports: [recipe_ingredients_service_1.RecipeIngredientsService],
    })
], RecipeIngredientsModule);
//# sourceMappingURL=recipe-ingredients.module.js.map