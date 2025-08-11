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
exports.NutritionController = void 0;
const common_1 = require("@nestjs/common");
const nutrition_service_1 = require("./nutrition.service");
const create_nutrition_dto_1 = require("./dto/create-nutrition.dto");
const update_nutrition_dto_1 = require("./dto/update-nutrition.dto");
const create_dietary_tags_dto_1 = require("./dto/create-dietary-tags.dto");
const update_dietary_tags_dto_1 = require("./dto/update-dietary-tags.dto");
let NutritionController = class NutritionController {
    nutritionService;
    constructor(nutritionService) {
        this.nutritionService = nutritionService;
    }
    async createNutrition(recipeId, createNutritionDto) {
        return this.nutritionService.createNutrition(createNutritionDto, recipeId);
    }
    async getNutritionWithTags(recipeId) {
        return this.nutritionService.getNutritionWithTagsByRecipeId(recipeId);
    }
    async getAllNutritions() {
        return this.nutritionService.getAllNutritions();
    }
    async getAllDietaryTags() {
        return this.nutritionService.getAllDietaryTags();
    }
    async getNutrition(recipeId) {
        return this.nutritionService.getNutritionByRecipeId(recipeId);
    }
    async updateNutrition(recipeId, updateNutritionDto) {
        return this.nutritionService.updateNutrition(recipeId, updateNutritionDto);
    }
    async deleteNutrition(recipeId) {
        return this.nutritionService.deleteNutrition(recipeId);
    }
    async createDietaryTag(recipeId, createDietaryTagsDto) {
        return this.nutritionService.createDietaryTag(createDietaryTagsDto, recipeId);
    }
    async getDietaryTags(recipeId) {
        return this.nutritionService.getDietaryTagsByRecipeId(recipeId);
    }
    async updateDietaryTag(recipeId, updateDietaryTagsDto) {
        try {
            return await this.nutritionService.updateDietaryTag(recipeId, updateDietaryTagsDto);
        }
        catch (error) {
            return { message: error.message };
        }
    }
    async deleteDietaryTag(recipeId) {
        try {
            return await this.nutritionService.deleteDietaryTag(recipeId);
        }
        catch (error) {
            return { message: error.message };
        }
    }
    async deleteSpecificDietaryTag(recipeId, tag) {
        try {
            return await this.nutritionService.deleteSpecificDietaryTag(recipeId, tag);
        }
        catch (error) {
            return { message: error.message };
        }
    }
};
exports.NutritionController = NutritionController;
__decorate([
    (0, common_1.Post)(':recipeId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_nutrition_dto_1.CreateNutritionDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "createNutrition", null);
__decorate([
    (0, common_1.Get)(':recipeId/with-tags'),
    __param(0, (0, common_1.Param)('recipeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getNutritionWithTags", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getAllNutritions", null);
__decorate([
    (0, common_1.Get)('tags'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getAllDietaryTags", null);
__decorate([
    (0, common_1.Get)(':recipeId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getNutrition", null);
__decorate([
    (0, common_1.Put)(':recipeId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_nutrition_dto_1.UpdateNutritionDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "updateNutrition", null);
__decorate([
    (0, common_1.Delete)(':recipeId'),
    __param(0, (0, common_1.Param)('recipeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "deleteNutrition", null);
__decorate([
    (0, common_1.Post)(':recipeId/tags'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_dietary_tags_dto_1.CreateDietaryTagsDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "createDietaryTag", null);
__decorate([
    (0, common_1.Get)(':recipeId/tags'),
    __param(0, (0, common_1.Param)('recipeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "getDietaryTags", null);
__decorate([
    (0, common_1.Put)(':recipeId/tags'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_dietary_tags_dto_1.UpdateDietaryTagsDto]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "updateDietaryTag", null);
__decorate([
    (0, common_1.Delete)(':recipeId/tags'),
    __param(0, (0, common_1.Param)('recipeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "deleteDietaryTag", null);
__decorate([
    (0, common_1.Delete)(':recipeId/tags/:tag'),
    __param(0, (0, common_1.Param)('recipeId')),
    __param(1, (0, common_1.Param)('tag')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], NutritionController.prototype, "deleteSpecificDietaryTag", null);
exports.NutritionController = NutritionController = __decorate([
    (0, common_1.Controller)('nutrition'),
    __metadata("design:paramtypes", [nutrition_service_1.NutritionService])
], NutritionController);
//# sourceMappingURL=nutrition.controller.js.map