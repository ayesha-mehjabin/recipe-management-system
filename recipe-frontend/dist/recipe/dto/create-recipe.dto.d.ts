declare enum Difficulty {
    EASY = "easy",
    MEDIUM = "medium",
    HARD = "hard"
}
export declare class CreateRecipeDto {
    title: string;
    description: string;
    prep_time: number;
    cook_time: number;
    servings: number;
    difficulty: Difficulty;
    tags: string[];
    image_url: string;
}
export {};
