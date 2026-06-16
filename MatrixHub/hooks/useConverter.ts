/**
 * MatrixHub Conversion Engine Hook
 * Uses math.js for unit conversions with live matrix calculations
 */

import type { CategoryType } from '@/constants/units';
import { UNITS } from '@/constants/units';
import { all, create } from 'mathjs';
import { useCallback, useEffect, useMemo, useState } from 'react';

const math = create(all);

export interface ConversionResult {
  unitId: string;
  unitName: string;
  unitSymbol: string;
  value: number;
  formattedValue: string;
}

export interface UseConverterResult {
  inputValue: string;
  setInputValue: (value: string) => void;
  inputUnit: string;
  setInputUnit: (unit: string) => void;
  results: ConversionResult[];
  error: string | null;
  isValid: boolean;
  formatValue: (value: number) => string;
}

/**
 * Main conversion hook
 * Converts input value from one unit to all units in the category
 */
export const useConverter = (
  category: CategoryType,
  scientificNotation: boolean = false,
  decimalPrecision: number = 4
): UseConverterResult => {
  const [inputValue, setInputValue] = useState<string>('1');
  const [inputUnit, setInputUnit] = useState<string>('');
  const [results, setResults] = useState<ConversionResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Get category info and units
  const categoryInfo = useMemo(() => UNITS[category], [category]);
  const units = useMemo(() => categoryInfo?.units || [], [categoryInfo]);

  // Set default input unit when category changes
  useEffect(() => {
    if (units.length > 0 && !inputUnit) {
      setInputUnit(units[0].id);
    }
  }, [units, inputUnit]);

  // Format value based on preferences
  const formatValue = useCallback((value: number): string => {
    if (!isFinite(value)) return 'Invalid';
    
    if (scientificNotation) {
      return value.toExponential(decimalPrecision);
    }
    
    // For very large or very small numbers, use scientific notation anyway
    if (Math.abs(value) > 1e10 || (Math.abs(value) < 1e-4 && value !== 0)) {
      return value.toExponential(decimalPrecision);
    }
    
    // Smart decimal places based on magnitude
    if (Math.abs(value) >= 1000) {
      return value.toFixed(Math.max(0, decimalPrecision - 3));
    } else if (Math.abs(value) >= 1) {
      return value.toFixed(decimalPrecision);
    } else {
      return value.toFixed(Math.min(decimalPrecision + 2, 10));
    }
  }, [scientificNotation, decimalPrecision]);

  // Perform conversion when inputs change
  useEffect(() => {
    if (!inputValue || !inputUnit || units.length === 0) {
      setResults([]);
      setError(null);
      return;
    }

    try {
      const numValue = parseFloat(inputValue);
      
      if (isNaN(numValue)) {
        setError('Please enter a valid number');
        setResults([]);
        return;
      }

      // Special handling for temperature (requires different conversion approach)
      if (category === 'temperature') {
        const tempResults = convertTemperature(numValue, inputUnit, units, formatValue);
        setResults(tempResults);
        setError(null);
        return;
      }

      // Create math.js unit
      const sourceUnit = math.unit(numValue, inputUnit);
      
      // Convert to all units in category
      const conversionResults: ConversionResult[] = units
        .filter(unit => unit.id !== inputUnit) // Don't include source unit
        .map(unit => {
          try {
            const converted = sourceUnit.toNumber(unit.id);
            
            return {
              unitId: unit.id,
              unitName: unit.name,
              unitSymbol: unit.symbol,
              value: converted,
              formattedValue: formatValue(converted),
            };
          } catch (err) {
            // Unit might not be compatible
            return null;
          }
        })
        .filter((result): result is ConversionResult => result !== null);

      setResults(conversionResults);
      setError(null);
    } catch (err) {
      setError('Unable to convert between these units');
      setResults([]);
      console.error('Conversion error:', err);
    }
  }, [inputValue, inputUnit, units, category, formatValue]);

  return {
    inputValue,
    setInputValue,
    inputUnit,
    setInputUnit,
    results,
    error,
    isValid: results.length > 0 && error === null,
    formatValue,
  };
};

/**
 * Special temperature conversion handler
 * Temperature requires offset conversion, not just scaling
 */
function convertTemperature(
  value: number,
  fromUnit: string,
  units: Array<{ id: string; name: string; symbol: string }>,
  formatValue: (value: number) => string
): ConversionResult[] {
  const results: ConversionResult[] = [];

  // Convert to Celsius first as intermediate
  let celsius: number;
  
  switch (fromUnit) {
    case 'degC':
      celsius = value;
      break;
    case 'degF':
      celsius = (value - 32) * 5 / 9;
      break;
    case 'K':
      celsius = value - 273.15;
      break;
    case 'degR':
      celsius = (value - 491.67) * 5 / 9;
      break;
    default:
      celsius = value;
  }

  // Convert from Celsius to all other units
  units.forEach(unit => {
    if (unit.id === fromUnit) return; // Skip source unit

    let converted: number;
    
    switch (unit.id) {
      case 'degC':
        converted = celsius;
        break;
      case 'degF':
        converted = celsius * 9 / 5 + 32;
        break;
      case 'K':
        converted = celsius + 273.15;
        break;
      case 'degR':
        converted = (celsius + 273.15) * 9 / 5;
        break;
      default:
        return;
    }

    results.push({
      unitId: unit.id,
      unitName: unit.name,
      unitSymbol: unit.symbol,
      value: converted,
      formattedValue: formatValue(converted),
    });
  });

  return results;
}

/**
 * Quick conversion helper for one-off conversions
 */
export const convertUnit = (
  value: number,
  fromUnit: string,
  toUnit: string
): number | null => {
  try {
    const source = math.unit(value, fromUnit);
    return source.toNumber(toUnit);
  } catch (error) {
    console.error('Conversion error:', error);
    return null;
  }
};
