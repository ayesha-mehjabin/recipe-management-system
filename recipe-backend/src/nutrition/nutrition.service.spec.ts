import { Test, TestingModule } from '@nestjs/testing';
import { NutritionService } from './nutrition.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RecipeNutrition } from './entities/recipe-nutrition.entity';
import { DietaryTags } from './entities/dietary-tags.entity';

describe('NutritionService', () => {
  let service: NutritionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NutritionService,
        {
          provide: getRepositoryToken(RecipeNutrition),
          useValue: {}, // mock repository
        },
        {
          provide: getRepositoryToken(DietaryTags),
          useValue: {}, // mock repository
        },
      ],
    }).compile();

    service = module.get<NutritionService>(NutritionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
