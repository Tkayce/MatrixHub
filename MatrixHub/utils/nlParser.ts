/**
 * MatrixHub Natural Language Parser
 * Extracts conversion parameters from natural language queries
 * Examples: "50 kg to lbs", "100 km in miles", "convert 5 feet to meters"
 */

import { getAllUnits, type CategoryType } from '@/constants/units';

export interface ParsedConversion {
  value: number;
  fromUnit: string;
  toUnit: string;
  category: CategoryType;
  originalQuery: string;
}

/**
 * Parse natural language conversion query
 * Returns null if query cannot be parsed
 */
export const parseConversionQuery = (query: string): ParsedConversion | null => {
  if (!query || query.trim().length === 0) {
    return null;
  }

  const normalizedQuery = query.toLowerCase().trim();
  
  // Try different patterns
  const patterns = [
    // "50 kg to lbs", "100 km to miles"
    /^(\d+\.?\d*)\s*([a-zA-Z°µμ\/]+)\s+(?:to|in|into)\s+([a-zA-Z°µμ\/]+)$/,
    
    // "convert 50 kg to lbs", "convert 100 km to miles"
    /^convert\s+(\d+\.?\d*)\s*([a-zA-Z°µμ\/]+)\s+(?:to|in|into)\s+([a-zA-Z°µμ\/]+)$/,
    
    // "50kg to lbs" (no space between number and unit)
    /^(\d+\.?\d*)([a-zA-Z°µμ\/]+)\s+(?:to|in|into)\s+([a-zA-Z°µμ\/]+)$/,
    
    // "50 kilograms to pounds" (full unit names)
    /^(\d+\.?\d*)\s+([a-z\s]+)\s+(?:to|in|into)\s+([a-z\s]+)$/,
  ];

  let matches: RegExpMatchArray | null = null;
  
  for (const pattern of patterns) {
    matches = normalizedQuery.match(pattern);
    if (matches) break;
  }

  if (!matches || matches.length < 4) {
    return null;
  }

  const [, valueStr, fromUnitStr, toUnitStr] = matches;
  const value = parseFloat(valueStr);

  if (isNaN(value)) {
    return null;
  }

  // Find matching units from registry
  const allUnits = getAllUnits();
  
  const fromUnit = findUnitBySearch(fromUnitStr.trim(), allUnits);
  const toUnit = findUnitBySearch(toUnitStr.trim(), allUnits);

  if (!fromUnit || !toUnit) {
    return null;
  }

  // Verify units are in the same category
  if (fromUnit.category !== toUnit.category) {
    return null;
  }

  return {
    value,
    fromUnit: fromUnit.id,
    toUnit: toUnit.id,
    category: fromUnit.category,
    originalQuery: query,
  };
};

/**
 * Find unit by searching keywords, symbols, and names
 * Fuzzy matching with tolerance for common typos
 */
function findUnitBySearch(
  search: string,
  allUnits: Array<{ id: string; name: string; symbol: string; keywords: string[]; category: CategoryType }>
): { id: string; category: CategoryType } | null {
  const lowerSearch = search.toLowerCase().trim();
  
  // Exact match on ID
  let match = allUnits.find(unit => unit.id.toLowerCase() === lowerSearch);
  if (match) return { id: match.id, category: match.category };

  // Exact match on symbol
  match = allUnits.find(unit => unit.symbol.toLowerCase() === lowerSearch);
  if (match) return { id: match.id, category: match.category };

  // Exact match on keywords
  match = allUnits.find(unit => 
    unit.keywords.some(keyword => keyword.toLowerCase() === lowerSearch)
  );
  if (match) return { id: match.id, category: match.category };

  // Partial match on name
  match = allUnits.find(unit => 
    unit.name.toLowerCase().includes(lowerSearch) ||
    lowerSearch.includes(unit.name.toLowerCase())
  );
  if (match) return { id: match.id, category: match.category };

  // Partial match on keywords
  match = allUnits.find(unit =>
    unit.keywords.some(keyword => 
      keyword.toLowerCase().includes(lowerSearch) ||
      lowerSearch.includes(keyword.toLowerCase())
    )
  );
  if (match) return { id: match.id, category: match.category };

  // Common abbreviations and aliases
  const aliases: Record<string, string> = {
    // Length
    'meter': 'm',
    'meters': 'm',
    'metre': 'm',
    'metres': 'm',
    'kilometer': 'km',
    'kilometers': 'km',
    'kilometre': 'km',
    'kilometres': 'km',
    'centimeter': 'cm',
    'centimeters': 'cm',
    'centimetre': 'cm',
    'centimetres': 'cm',
    'millimeter': 'mm',
    'millimeters': 'mm',
    'millimetre': 'mm',
    'millimetres': 'mm',
    'mile': 'mi',
    'miles': 'mi',
    'foot': 'ft',
    'feet': 'ft',
    'inch': 'in',
    'inches': 'in',
    'yard': 'yd',
    'yards': 'yd',
    
    // Mass
    'kilogram': 'kg',
    'kilograms': 'kg',
    'kilo': 'kg',
    'kilos': 'kg',
    'gram': 'g',
    'grams': 'g',
    'milligram': 'mg',
    'milligrams': 'mg',
    'pound': 'lb',
    'pounds': 'lb',
    'lbs': 'lb',
    'ounce': 'oz',
    'ounces': 'oz',
    
    // Temperature
    'celsius': 'degC',
    'centigrade': 'degC',
    'fahrenheit': 'degF',
    'kelvin': 'K',
    
    // Volume
    'liter': 'l',
    'liters': 'l',
    'litre': 'l',
    'litres': 'l',
    'milliliter': 'ml',
    'milliliters': 'ml',
    'millilitre': 'ml',
    'millilitres': 'ml',
    'gallon': 'gal',
    'gallons': 'gal',
    
    // Digital
    'gigabyte': 'GB',
    'gigabytes': 'GB',
    'megabyte': 'MB',
    'megabytes': 'MB',
    'kilobyte': 'KB',
    'kilobytes': 'KB',
    'byte': 'byte',
    'bytes': 'byte',
    'bit': 'bit',
    'bits': 'bit',
  };

  const aliasedId = aliases[lowerSearch];
  if (aliasedId) {
    match = allUnits.find(unit => unit.id === aliasedId);
    if (match) return { id: match.id, category: match.category };
  }

  return null;
}

/**
 * Suggest corrections for invalid queries
 */
export const suggestCorrections = (query: string): string[] => {
  const suggestions: string[] = [];
  
  // Check if query has a number
  if (!/\d/.test(query)) {
    suggestions.push('Include a number value (e.g., "50 kg to lbs")');
  }
  
  // Check if query has conversion words
  if (!/(to|in|into|convert)/.test(query.toLowerCase())) {
    suggestions.push('Use "to" or "in" (e.g., "100 km to miles")');
  }
  
  // Check if query has at least 2 potential units
  const words = query.toLowerCase().split(/\s+/);
  const unitWords = words.filter(word => word.length > 1 && !/^(to|in|into|convert|from)$/.test(word));
  
  if (unitWords.length < 2) {
    suggestions.push('Specify both source and target units');
  }
  
  if (suggestions.length === 0) {
    suggestions.push('Try: "50 kg to lbs" or "100 km to miles"');
  }
  
  return suggestions;
};

/**
 * Test if query looks like a conversion query (even if unparseable)
 */
export const looksLikeConversion = (query: string): boolean => {
  const lowerQuery = query.toLowerCase();
  return (
    /\d/.test(query) && // Has a number
    (/(to|in|into|convert)/.test(lowerQuery) || // Has conversion keyword
     /\d+\s*[a-z]+\s+[a-z]+/.test(lowerQuery)) // Has pattern like "50 kg lb"
  );
};
