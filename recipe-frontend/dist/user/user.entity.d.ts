import { Recipe } from '../recipe/recipe.entity';
export declare class User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    roles: string[];
    agreeToTerms: boolean;
    testColumn?: string;
    isVerified: boolean;
    otp: string | null;
    otpExpiresAt: Date | null;
    recipes: Recipe[];
}
