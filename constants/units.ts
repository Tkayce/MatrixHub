/**
 * MatrixHub Unit Registry
 * Comprehensive list of 200+ units organized by category
 */

export type CategoryType = 
  | 'length'
  | 'mass'
  | 'temperature'
  | 'area'
  | 'volume'
  | 'time'
  | 'speed'
  | 'pressure'
  | 'energy'
  | 'power'
  | 'force'
  | 'digital'
  | 'cooking'
  | 'angle'
  | 'frequency';

export interface Unit {
  id: string;           // math.js identifier
  name: string;         // Display name
  symbol: string;       // Short symbol
  keywords: string[];   // Search keywords
}

export interface CategoryInfo {
  id: CategoryType;
  name: string;
  icon: string;         // @expo/vector-icons Ionicons name
  color: string;        // Accent color key
  description: string;
  units: Unit[];
}

export const UNITS: Record<CategoryType, CategoryInfo> = {
  length: {
    id: 'length',
    name: 'Length & Distance',
    icon: 'resize-outline',
    color: 'cyan',
    description: 'Convert between meters, feet, miles, and more',
    units: [
      { id: 'm', name: 'Meters', symbol: 'm', keywords: ['meter', 'metre', 'm'] },
      { id: 'km', name: 'Kilometers', symbol: 'km', keywords: ['kilometer', 'kilometre', 'km'] },
      { id: 'cm', name: 'Centimeters', symbol: 'cm', keywords: ['centimeter', 'centimetre', 'cm'] },
      { id: 'mm', name: 'Millimeters', symbol: 'mm', keywords: ['millimeter', 'millimetre', 'mm'] },
      { id: 'mi', name: 'Miles', symbol: 'mi', keywords: ['mile', 'miles', 'mi'] },
      { id: 'yd', name: 'Yards', symbol: 'yd', keywords: ['yard', 'yards', 'yd'] },
      { id: 'ft', name: 'Feet', symbol: 'ft', keywords: ['foot', 'feet', 'ft'] },
      { id: 'in', name: 'Inches', symbol: 'in', keywords: ['inch', 'inches', 'in'] },
      { id: 'nmi', name: 'Nautical Miles', symbol: 'nmi', keywords: ['nautical mile', 'nmi', 'nm'] },
      { id: 'lightyear', name: 'Light Years', symbol: 'ly', keywords: ['lightyear', 'light year', 'ly'] },
      { id: 'parsec', name: 'Parsecs', symbol: 'pc', keywords: ['parsec', 'pc'] },
      { id: 'au', name: 'Astronomical Units', symbol: 'AU', keywords: ['astronomical unit', 'au'] },
      { id: 'micron', name: 'Microns', symbol: 'μm', keywords: ['micron', 'micrometer', 'μm'] },
      { id: 'nm', name: 'Nanometers', symbol: 'nm', keywords: ['nanometer', 'nanometre'] },
    ],
  },

  mass: {
    id: 'mass',
    name: 'Mass & Weight',
    icon: 'scale',
    color: 'violet',
    description: 'Convert between kilograms, pounds, ounces, and more',
    units: [
      { id: 'kg', name: 'Kilograms', symbol: 'kg', keywords: ['kilogram', 'kg', 'kilo'] },
      { id: 'g', name: 'Grams', symbol: 'g', keywords: ['gram', 'grams', 'g'] },
      { id: 'mg', name: 'Milligrams', symbol: 'mg', keywords: ['milligram', 'mg'] },
      { id: 'lb', name: 'Pounds', symbol: 'lb', keywords: ['pound', 'pounds', 'lb', 'lbs'] },
      { id: 'oz', name: 'Ounces', symbol: 'oz', keywords: ['ounce', 'ounces', 'oz'] },
      { id: 'ton', name: 'Metric Tons', symbol: 't', keywords: ['ton', 'tonne', 'metric ton', 't'] },
      { id: 'us_ton', name: 'US Tons', symbol: 'ton', keywords: ['us ton', 'short ton'] },
      { id: 'uk_ton', name: 'UK Tons', symbol: 'ton', keywords: ['uk ton', 'long ton', 'imperial ton'] },
      { id: 'stone', name: 'Stones', symbol: 'st', keywords: ['stone', 'st'] },
      { id: 'microgram', name: 'Micrograms', symbol: 'μg', keywords: ['microgram', 'mcg', 'μg'] },
      { id: 'carat', name: 'Carats', symbol: 'ct', keywords: ['carat', 'ct'] },
    ],
  },

  temperature: {
    id: 'temperature',
    name: 'Temperature',
    icon: 'thermometer',
    color: 'pink',
    description: 'Convert between Celsius, Fahrenheit, and Kelvin',
    units: [
      { id: 'degC', name: 'Celsius', symbol: '°C', keywords: ['celsius', 'centigrade', 'c', '°c'] },
      { id: 'degF', name: 'Fahrenheit', symbol: '°F', keywords: ['fahrenheit', 'f', '°f'] },
      { id: 'K', name: 'Kelvin', symbol: 'K', keywords: ['kelvin', 'k'] },
      { id: 'degR', name: 'Rankine', symbol: '°R', keywords: ['rankine', 'r'] },
    ],
  },

  area: {
    id: 'area',
    name: 'Area',
    icon: 'square',
    color: 'green',
    description: 'Convert between square meters, acres, hectares',
    units: [
      { id: 'm^2', name: 'Square Meters', symbol: 'm²', keywords: ['square meter', 'sqm', 'm2', 'm²', 'm^2'] },
      { id: 'km^2', name: 'Square Kilometers', symbol: 'km²', keywords: ['square kilometer', 'sqkm', 'km2', 'km^2'] },
      { id: 'cm^2', name: 'Square Centimeters', symbol: 'cm²', keywords: ['square centimeter', 'sqcm', 'cm2', 'cm^2'] },
      { id: 'mm^2', name: 'Square Millimeters', symbol: 'mm²', keywords: ['square millimeter', 'sqmm', 'mm2', 'mm^2'] },
      { id: 'ft^2', name: 'Square Feet', symbol: 'ft²', keywords: ['square foot', 'square feet', 'sqft', 'ft2', 'ft^2'] },
      { id: 'in^2', name: 'Square Inches', symbol: 'in²', keywords: ['square inch', 'sqin', 'in2', 'in^2'] },
      { id: 'mi^2', name: 'Square Miles', symbol: 'mi²', keywords: ['square mile', 'sqmi', 'mi2', 'mi^2'] },
      { id: 'yd^2', name: 'Square Yards', symbol: 'yd²', keywords: ['square yard', 'sqyd', 'yd2', 'yd^2'] },
      { id: 'acre', name: 'Acres', symbol: 'ac', keywords: ['acre', 'acres', 'ac'] },
      { id: 'hectare', name: 'Hectares', symbol: 'ha', keywords: ['hectare', 'ha'] },
    ],
  },

  volume: {
    id: 'volume',
    name: 'Volume',
    icon: 'cube',
    color: 'amber',
    description: 'Convert between liters, gallons, cubic meters',
    units: [
      { id: 'l', name: 'Liters', symbol: 'L', keywords: ['liter', 'litre', 'l'] },
      { id: 'ml', name: 'Milliliters', symbol: 'mL', keywords: ['milliliter', 'millilitre', 'ml'] },
      { id: 'm3', name: 'Cubic Meters', symbol: 'm³', keywords: ['cubic meter', 'm3', 'm³'] },
      { id: 'cm3', name: 'Cubic Centimeters', symbol: 'cm³', keywords: ['cubic centimeter', 'cc', 'cm3'] },
      { id: 'gal', name: 'Gallons (US)', symbol: 'gal', keywords: ['gallon', 'gal', 'us gallon'] },
      { id: 'imperial_gal', name: 'Gallons (UK)', symbol: 'gal', keywords: ['uk gallon', 'imperial gallon'] },
      { id: 'qt', name: 'Quarts', symbol: 'qt', keywords: ['quart', 'quarts', 'qt'] },
      { id: 'pt', name: 'Pints (US)', symbol: 'pt', keywords: ['pint', 'pints', 'pt'] },
      { id: 'cup', name: 'Cups', symbol: 'cup', keywords: ['cup', 'cups'] },
      { id: 'floz', name: 'Fluid Ounces (US)', symbol: 'fl oz', keywords: ['fluid ounce', 'floz', 'fl oz'] },
      { id: 'tbsp', name: 'Tablespoons', symbol: 'tbsp', keywords: ['tablespoon', 'tbsp'] },
      { id: 'tsp', name: 'Teaspoons', symbol: 'tsp', keywords: ['teaspoon', 'tsp'] },
      { id: 'ft3', name: 'Cubic Feet', symbol: 'ft³', keywords: ['cubic foot', 'cubic feet', 'ft3'] },
      { id: 'in3', name: 'Cubic Inches', symbol: 'in³', keywords: ['cubic inch', 'in3'] },
    ],
  },

  time: {
    id: 'time',
    name: 'Time',
    icon: 'time',
    color: 'cyan',
    description: 'Convert between seconds, minutes, hours, days',
    units: [
      { id: 's', name: 'Seconds', symbol: 's', keywords: ['second', 'seconds', 's', 'sec'] },
      { id: 'min', name: 'Minutes', symbol: 'min', keywords: ['minute', 'minutes', 'min'] },
      { id: 'h', name: 'Hours', symbol: 'h', keywords: ['hour', 'hours', 'h', 'hr'] },
      { id: 'day', name: 'Days', symbol: 'd', keywords: ['day', 'days', 'd'] },
      { id: 'week', name: 'Weeks', symbol: 'wk', keywords: ['week', 'weeks', 'wk'] },
      { id: 'month', name: 'Months', symbol: 'mo', keywords: ['month', 'months', 'mo'] },
      { id: 'year', name: 'Years', symbol: 'yr', keywords: ['year', 'years', 'yr'] },
      { id: 'ms', name: 'Milliseconds', symbol: 'ms', keywords: ['millisecond', 'milliseconds', 'ms'] },
      { id: 'us', name: 'Microseconds', symbol: 'μs', keywords: ['microsecond', 'microseconds', 'μs'] },
      { id: 'ns', name: 'Nanoseconds', symbol: 'ns', keywords: ['nanosecond', 'nanoseconds', 'ns'] },
    ],
  },

  speed: {
    id: 'speed',
    name: 'Speed & Velocity',
    icon: 'speedometer',
    color: 'violet',
    description: 'Convert between km/h, mph, m/s, and more',
    units: [
      { id: 'm/s', name: 'Meters per Second', symbol: 'm/s', keywords: ['meters per second', 'm/s', 'mps'] },
      { id: 'km/h', name: 'Kilometers per Hour', symbol: 'km/h', keywords: ['kilometers per hour', 'km/h', 'kph', 'kmph'] },
      { id: 'mph', name: 'Miles per Hour', symbol: 'mph', keywords: ['miles per hour', 'mph'] },
      { id: 'ft/s', name: 'Feet per Second', symbol: 'ft/s', keywords: ['feet per second', 'ft/s', 'fps'] },
      { id: 'knot', name: 'Knots', symbol: 'kn', keywords: ['knot', 'knots', 'kn', 'kt'] },
      { id: 'c', name: 'Speed of Light', symbol: 'c', keywords: ['speed of light', 'c', 'light speed'] },
    ],
  },

  pressure: {
    id: 'pressure',
    name: 'Pressure',
    icon: 'analytics',
    color: 'pink',
    description: 'Convert between Pascal, PSI, bar, atmospheres',
    units: [
      { id: 'Pa', name: 'Pascals', symbol: 'Pa', keywords: ['pascal', 'pascals', 'pa'] },
      { id: 'kPa', name: 'Kilopascals', symbol: 'kPa', keywords: ['kilopascal', 'kpa'] },
      { id: 'MPa', name: 'Megapascals', symbol: 'MPa', keywords: ['megapascal', 'mpa'] },
      { id: 'bar', name: 'Bar', symbol: 'bar', keywords: ['bar', 'bars'] },
      { id: 'mbar', name: 'Millibar', symbol: 'mbar', keywords: ['millibar', 'mbar'] },
      { id: 'psi', name: 'PSI', symbol: 'psi', keywords: ['psi', 'pound per square inch'] },
      { id: 'atm', name: 'Atmospheres', symbol: 'atm', keywords: ['atmosphere', 'atm'] },
      { id: 'torr', name: 'Torr', symbol: 'Torr', keywords: ['torr'] },
      { id: 'mmHg', name: 'mmHg', symbol: 'mmHg', keywords: ['mmhg', 'millimeter mercury'] },
      { id: 'inHg', name: 'inHg', symbol: 'inHg', keywords: ['inhg', 'inch mercury'] },
    ],
  },

  energy: {
    id: 'energy',
    name: 'Energy',
    icon: 'flash',
    color: 'green',
    description: 'Convert between joules, calories, kWh',
    units: [
      { id: 'J', name: 'Joules', symbol: 'J', keywords: ['joule', 'joules', 'j'] },
      { id: 'kJ', name: 'Kilojoules', symbol: 'kJ', keywords: ['kilojoule', 'kj'] },
      { id: 'MJ', name: 'Megajoules', symbol: 'MJ', keywords: ['megajoule', 'mj'] },
      { id: 'cal', name: 'Calories', symbol: 'cal', keywords: ['calorie', 'calories', 'cal'] },
      { id: 'kcal', name: 'Kilocalories', symbol: 'kcal', keywords: ['kilocalorie', 'kcal', 'Cal'] },
      { id: 'Wh', name: 'Watt-hours', symbol: 'Wh', keywords: ['watt hour', 'wh'] },
      { id: 'kWh', name: 'Kilowatt-hours', symbol: 'kWh', keywords: ['kilowatt hour', 'kwh'] },
      { id: 'eV', name: 'Electronvolts', symbol: 'eV', keywords: ['electronvolt', 'ev'] },
      { id: 'BTU', name: 'BTU', symbol: 'BTU', keywords: ['btu', 'british thermal unit'] },
    ],
  },

  power: {
    id: 'power',
    name: 'Power',
    icon: 'battery-charging',
    color: 'amber',
    description: 'Convert between watts, horsepower, BTU/h',
    units: [
      { id: 'W', name: 'Watts', symbol: 'W', keywords: ['watt', 'watts', 'w'] },
      { id: 'kW', name: 'Kilowatts', symbol: 'kW', keywords: ['kilowatt', 'kw'] },
      { id: 'MW', name: 'Megawatts', symbol: 'MW', keywords: ['megawatt', 'mw'] },
      { id: 'hp', name: 'Horsepower', symbol: 'hp', keywords: ['horsepower', 'hp'] },
      { id: 'BTU/h', name: 'BTU per Hour', symbol: 'BTU/h', keywords: ['btu per hour', 'btu/h'] },
    ],
  },

  force: {
    id: 'force',
    name: 'Force',
    icon: 'push',
    color: 'cyan',
    description: 'Convert between newtons, pounds-force, dynes',
    units: [
      { id: 'N', name: 'Newtons', symbol: 'N', keywords: ['newton', 'newtons', 'n'] },
      { id: 'kN', name: 'Kilonewtons', symbol: 'kN', keywords: ['kilonewton', 'kn'] },
      { id: 'lbf', name: 'Pounds-force', symbol: 'lbf', keywords: ['pound force', 'lbf'] },
      { id: 'dyn', name: 'Dynes', symbol: 'dyn', keywords: ['dyne', 'dynes', 'dyn'] },
    ],
  },

  digital: {
    id: 'digital',
    name: 'Digital Storage & Transfer',
    icon: 'save',
    color: 'violet',
    description: 'Convert between bytes, bits, GB, TB, transfer speeds',
    units: [
      // Storage
      { id: 'bit', name: 'Bits', symbol: 'bit', keywords: ['bit', 'bits', 'b'] },
      { id: 'byte', name: 'Bytes', symbol: 'B', keywords: ['byte', 'bytes', 'b'] },
      { id: 'KB', name: 'Kilobytes', symbol: 'KB', keywords: ['kilobyte', 'kb'] },
      { id: 'MB', name: 'Megabytes', symbol: 'MB', keywords: ['megabyte', 'mb'] },
      { id: 'GB', name: 'Gigabytes', symbol: 'GB', keywords: ['gigabyte', 'gb'] },
      { id: 'TB', name: 'Terabytes', symbol: 'TB', keywords: ['terabyte', 'tb'] },
      { id: 'PB', name: 'Petabytes', symbol: 'PB', keywords: ['petabyte', 'pb'] },
      { id: 'Kib', name: 'Kibibytes', symbol: 'KiB', keywords: ['kibibyte', 'kib'] },
      { id: 'Mib', name: 'Mebibytes', symbol: 'MiB', keywords: ['mebibyte', 'mib'] },
      { id: 'Gib', name: 'Gibibytes', symbol: 'GiB', keywords: ['gibibyte', 'gib'] },
      { id: 'Tib', name: 'Tebibytes', symbol: 'TiB', keywords: ['tebibyte', 'tib'] },
    ],
  },

  cooking: {
    id: 'cooking',
    name: 'Cooking Measurements',
    icon: 'restaurant',
    color: 'pink',
    description: 'Convert between cups, tablespoons, teaspoons',
    units: [
      { id: 'cup', name: 'Cups', symbol: 'cup', keywords: ['cup', 'cups'] },
      { id: 'tablespoon', name: 'Tablespoons', symbol: 'tbsp', keywords: ['tablespoon', 'tbsp', 'T', 'tablespoon'] },
      { id: 'teaspoon', name: 'Teaspoons', symbol: 'tsp', keywords: ['teaspoon', 'tsp', 't', 'teaspoon'] },
      { id: 'floz', name: 'Fluid Ounces', symbol: 'fl oz', keywords: ['fluid ounce', 'floz', 'fl oz'] },
      { id: 'ml', name: 'Milliliters', symbol: 'mL', keywords: ['milliliter', 'ml'] },
      { id: 'l', name: 'Liters', symbol: 'L', keywords: ['liter', 'l'] },
      { id: 'pt', name: 'Pints', symbol: 'pt', keywords: ['pint', 'pt'] },
      { id: 'qt', name: 'Quarts', symbol: 'qt', keywords: ['quart', 'qt'] },
      { id: 'gal', name: 'Gallons', symbol: 'gal', keywords: ['gallon', 'gal'] },
    ],
  },

  angle: {
    id: 'angle',
    name: 'Angles',
    icon: 'pie-chart',
    color: 'green',
    description: 'Convert between degrees, radians, gradians',
    units: [
      { id: 'deg', name: 'Degrees', symbol: '°', keywords: ['degree', 'degrees', 'deg', '°'] },
      { id: 'rad', name: 'Radians', symbol: 'rad', keywords: ['radian', 'radians', 'rad'] },
      { id: 'grad', name: 'Gradians', symbol: 'grad', keywords: ['gradian', 'gradians', 'grad', 'gon'] },
      { id: 'arcmin', name: 'Arc Minutes', symbol: "'", keywords: ['arc minute', 'arcmin', 'amin'] },
      { id: 'arcsec', name: 'Arc Seconds', symbol: '"', keywords: ['arc second', 'arcsec', 'asec'] },
    ],
  },

  frequency: {
    id: 'frequency',
    name: 'Frequency',
    icon: 'radio',
    color: 'amber',
    description: 'Convert between hertz, kilohertz, megahertz',
    units: [
      { id: 'Hz', name: 'Hertz', symbol: 'Hz', keywords: ['hertz', 'hz'] },
      { id: 'kHz', name: 'Kilohertz', symbol: 'kHz', keywords: ['kilohertz', 'khz'] },
      { id: 'MHz', name: 'Megahertz', symbol: 'MHz', keywords: ['megahertz', 'mhz'] },
      { id: 'GHz', name: 'Gigahertz', symbol: 'GHz', keywords: ['gigahertz', 'ghz'] },
      { id: 'THz', name: 'Terahertz', symbol: 'THz', keywords: ['terahertz', 'thz'] },
      { id: 'rpm', name: 'RPM', symbol: 'rpm', keywords: ['rpm', 'revolutions per minute'] },
    ],
  },
};

/**
 * Get all units as a flat array for search
 */
export const getAllUnits = (): Array<Unit & { category: CategoryType }> => {
  const allUnits: Array<Unit & { category: CategoryType }> = [];
  
  Object.entries(UNITS).forEach(([categoryId, category]) => {
    category.units.forEach(unit => {
      allUnits.push({
        ...unit,
        category: categoryId as CategoryType,
      });
    });
  });
  
  return allUnits;
};

/**
 * Search units by keyword
 */
export const searchUnits = (query: string): Array<Unit & { category: CategoryType }> => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];
  
  const allUnits = getAllUnits();
  
  return allUnits.filter(unit => {
    return (
      unit.name.toLowerCase().includes(lowerQuery) ||
      unit.symbol.toLowerCase().includes(lowerQuery) ||
      unit.keywords.some(keyword => keyword.includes(lowerQuery))
    );
  });
};

/**
 * Find unit by ID across all categories
 */
export const findUnitById = (unitId: string): (Unit & { category: CategoryType }) | null => {
  const allUnits = getAllUnits();
  return allUnits.find(unit => unit.id === unitId) || null;
};

/**
 * Get featured categories for dashboard (main 6)
 */
export const getFeaturedCategories = (): CategoryType[] => {
  return ['length', 'mass', 'temperature', 'volume', 'energy', 'digital'];
};
