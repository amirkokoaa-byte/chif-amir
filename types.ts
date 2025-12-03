export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  title: string;
  country: string;
  description: string;
  prepTime: string;
  calories: number;
  ingredients: Ingredient[];
  steps: string[];
  imageUrl?: string;
}

export type DietType = 'LOSS' | 'GAIN';

export interface Meal {
  name: string;
  calories: number;
  description: string;
}

export interface DayPlan {
  day: number;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snack1?: Meal; // For weight loss
    snack2?: Meal; // For weight loss
  };
}

export enum ViewState {
  HOME = 'HOME',
  RECIPES = 'RECIPES',
  FRIDGE = 'FRIDGE',
  DIET = 'DIET',
}

// For UI selection - Specified Arabic Countries
export const COUNTRIES = [
  "مصر", 
  "السعودية", 
  "الهند", 
  "سوريا", 
  "إيطاليا", 
  "المغرب"
];