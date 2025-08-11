import { IngredientsService } from './ingredients.service';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
export declare class IngredientsController {
    private readonly ingredientsService;
    constructor(ingredientsService: IngredientsService);
    create(createIngredientDto: CreateIngredientDto): Promise<import("./ingredients.entity").Ingredient>;
    findAll(): Promise<import("./ingredients.entity").Ingredient[]>;
    findOne(id: number): Promise<import("./ingredients.entity").Ingredient>;
    update(id: number, updateIngredientDto: UpdateIngredientDto): Promise<import("./ingredients.entity").Ingredient>;
    remove(id: number): Promise<void>;
}
