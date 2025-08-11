import { Repository } from 'typeorm';
import { Ingredient } from './ingredients.entity';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
export declare class IngredientsService {
    private ingredientsRepository;
    constructor(ingredientsRepository: Repository<Ingredient>);
    create(createIngredientDto: CreateIngredientDto): Promise<Ingredient>;
    findAll(): Promise<Ingredient[]>;
    findOne(id: number): Promise<Ingredient>;
    update(id: number, updateIngredientDto: UpdateIngredientDto): Promise<Ingredient>;
    remove(id: number): Promise<void>;
}
