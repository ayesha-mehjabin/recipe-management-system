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
exports.Recipe = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../user/user.entity");
const recipe_ingredients_entity_1 = require("../recipe-ingredients/recipe-ingredients.entity");
const dietary_tags_entity_1 = require("../nutrition/entities/dietary-tags.entity");
const recipe_nutrition_entity_1 = require("../nutrition/entities/recipe-nutrition.entity");
let Recipe = class Recipe {
    id;
    title;
    description;
    prep_time;
    cook_time;
    servings;
    difficulty;
    author;
    featured;
    tags;
    image_url;
    created_at;
    recipe_ingredients;
    dietaryTags;
    recipeNutrition;
};
exports.Recipe = Recipe;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Recipe.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Recipe.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Recipe.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Recipe.prototype, "prep_time", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Recipe.prototype, "cook_time", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Recipe.prototype, "servings", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Recipe.prototype, "difficulty", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, user => user.recipes, { nullable: true }),
    __metadata("design:type", user_entity_1.User)
], Recipe.prototype, "author", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Recipe.prototype, "featured", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { array: true }),
    __metadata("design:type", Array)
], Recipe.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], Recipe.prototype, "image_url", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Recipe.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => recipe_ingredients_entity_1.RecipeIngredient, recipeIngredient => recipeIngredient.recipe),
    __metadata("design:type", Array)
], Recipe.prototype, "recipe_ingredients", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => dietary_tags_entity_1.DietaryTags, dietaryTags => dietaryTags.recipe),
    __metadata("design:type", Array)
], Recipe.prototype, "dietaryTags", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => recipe_nutrition_entity_1.RecipeNutrition, recipeNutrition => recipeNutrition.recipe),
    __metadata("design:type", Array)
], Recipe.prototype, "recipeNutrition", void 0);
exports.Recipe = Recipe = __decorate([
    (0, typeorm_1.Entity)('recipe')
], Recipe);
//# sourceMappingURL=recipe.entity.js.map