/**
 * Specialty Converters
 * Custom conversion formulas for units not supported by math.js
 * Includes shoe sizes, fuel consumption, and other edge cases
 */

/**
 * Shoe Size Conversions
 * Note: These are approximate conversions as sizing varies by manufacturer
 */

export interface ShoeSize {
  us_men?: number;
  us_women?: number;
  uk?: number;
  eu?: number;
  jp?: number;
}

export function convertShoeSize(size: number, fromSystem: keyof ShoeSize, toSystem: keyof ShoeSize): number | null {
  // Convert to EU (European) as intermediate standard
  let euSize: number;

  switch (fromSystem) {
    case 'us_men':
      euSize = size + 33;
      break;
    case 'us_women':
      euSize = size + 31;
      break;
    case 'uk':
      euSize = size + 33.5;
      break;
    case 'eu':
      euSize = size;
      break;
    case 'jp':
      euSize = size / 0.65;
      break;
    default:
      return null;
  }

  // Convert from EU to target system
  switch (toSystem) {
    case 'us_men':
      return euSize - 33;
    case 'us_women':
      return euSize - 31;
    case 'uk':
      return euSize - 33.5;
    case 'eu':
      return euSize;
    case 'jp':
      return euSize * 0.65;
    default:
      return null;
  }
}

/**
 * Fuel Consumption Conversions
 * Handles the inverse relationship between L/100km and mpg
 */

export type FuelUnit = 'l_per_100km' | 'mpg_us' | 'mpg_imperial' | 'km_per_l';

export function convertFuelConsumption(value: number, fromUnit: FuelUnit, toUnit: FuelUnit): number | null {
  if (value <= 0) return null;

  // Convert to L/100km as intermediate standard
  let lPer100km: number;

  switch (fromUnit) {
    case 'l_per_100km':
      lPer100km = value;
      break;
    case 'mpg_us':
      // US gallon = 3.785411784 liters
      lPer100km = 235.214583 / value;
      break;
    case 'mpg_imperial':
      // Imperial gallon = 4.54609 liters
      lPer100km = 282.48093 / value;
      break;
    case 'km_per_l':
      lPer100km = 100 / value;
      break;
    default:
      return null;
  }

  // Convert from L/100km to target unit
  switch (toUnit) {
    case 'l_per_100km':
      return lPer100km;
    case 'mpg_us':
      return 235.214583 / lPer100km;
    case 'mpg_imperial':
      return 282.48093 / lPer100km;
    case 'km_per_l':
      return 100 / lPer100km;
    default:
      return null;
  }
}

/**
 * Cooking Ingredient Conversions (Volume to Weight)
 * These are approximate and vary by ingredient density
 * Values are for converting cups to grams
 */

export interface IngredientDensity {
  name: string;
  gramsPerCup: number;
  gramsPerTbsp: number;
  gramsPerTsp: number;
}

export const COMMON_INGREDIENTS: Record<string, IngredientDensity> = {
  water: {
    name: 'Water',
    gramsPerCup: 240,
    gramsPerTbsp: 15,
    gramsPerTsp: 5,
  },
  flour_all_purpose: {
    name: 'All-Purpose Flour',
    gramsPerCup: 120,
    gramsPerTbsp: 7.5,
    gramsPerTsp: 2.5,
  },
  sugar_granulated: {
    name: 'Granulated Sugar',
    gramsPerCup: 200,
    gramsPerTbsp: 12.5,
    gramsPerTsp: 4.2,
  },
  sugar_brown: {
    name: 'Brown Sugar (packed)',
    gramsPerCup: 220,
    gramsPerTbsp: 13.75,
    gramsPerTsp: 4.6,
  },
  butter: {
    name: 'Butter',
    gramsPerCup: 227,
    gramsPerTbsp: 14.2,
    gramsPerTsp: 4.7,
  },
  milk: {
    name: 'Milk',
    gramsPerCup: 245,
    gramsPerTbsp: 15.3,
    gramsPerTsp: 5.1,
  },
  oil: {
    name: 'Vegetable Oil',
    gramsPerCup: 218,
    gramsPerTbsp: 13.6,
    gramsPerTsp: 4.5,
  },
  honey: {
    name: 'Honey',
    gramsPerCup: 340,
    gramsPerTbsp: 21,
    gramsPerTsp: 7,
  },
  salt: {
    name: 'Salt',
    gramsPerCup: 292,
    gramsPerTbsp: 18.25,
    gramsPerTsp: 6,
  },
  cocoa_powder: {
    name: 'Cocoa Powder',
    gramsPerCup: 100,
    gramsPerTbsp: 6.25,
    gramsPerTsp: 2.1,
  },
};

export function convertIngredient(
  value: number,
  fromUnit: 'cup' | 'tbsp' | 'tsp' | 'g',
  toUnit: 'cup' | 'tbsp' | 'tsp' | 'g',
  ingredient: string = 'water'
): number | null {
  const ingredientData = COMMON_INGREDIENTS[ingredient];
  if (!ingredientData) return null;

  // Convert to grams first
  let grams: number;

  switch (fromUnit) {
    case 'cup':
      grams = value * ingredientData.gramsPerCup;
      break;
    case 'tbsp':
      grams = value * ingredientData.gramsPerTbsp;
      break;
    case 'tsp':
      grams = value * ingredientData.gramsPerTsp;
      break;
    case 'g':
      grams = value;
      break;
    default:
      return null;
  }

  // Convert from grams to target unit
  switch (toUnit) {
    case 'cup':
      return grams / ingredientData.gramsPerCup;
    case 'tbsp':
      return grams / ingredientData.gramsPerTbsp;
    case 'tsp':
      return grams / ingredientData.gramsPerTsp;
    case 'g':
      return grams;
    default:
      return null;
  }
}

/**
 * Check if a conversion requires specialty handling
 */
export function requiresSpecialtyConverter(fromUnit: string, toUnit: string): boolean {
  const shoeSizeUnits = ['us_men_shoe', 'us_women_shoe', 'uk_shoe', 'eu_shoe', 'jp_shoe'];
  const fuelUnits = ['l_per_100km', 'mpg_us', 'mpg_imperial', 'km_per_l'];

  const isShoeSize = shoeSizeUnits.includes(fromUnit) || shoeSizeUnits.includes(toUnit);
  const isFuel = fuelUnits.includes(fromUnit) || fuelUnits.includes(toUnit);

  return isShoeSize || isFuel;
}
