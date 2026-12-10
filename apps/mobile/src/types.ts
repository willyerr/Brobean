export type Bean = {
  id: number; name: string; roastery: string; originCountry?: string;
  originRegion?: string; originFarm?: string; variety?: string; process?: string;
  roastLevel?: string; roastDate?: string; bagWeightGrams?: number;
  price?: number; notes?: string; archivedAt?: string | null;
};
export type Brew = {
  id: number; beanId: number; preparationId: number; rating: number;
  brewedAt: string; note?: string; values: Record<string, string | number | boolean | string[]>;
};
export type Preparation = {
  id: number; name: string; slug: string; note?: string | null;
  style_type: string; is_builtin: number; use_custom_parameters: number;
  archived_at: string | null;
};
export type Parameter = {
  parameter_key: string; label: string; value_type: 'text'|'number'|'duration'|'boolean'|'text_list';
  unit: string | null; preparation_phase: 'before'|'during'|'after';
  is_enabled: number; is_required: number;
};
export type Recipe = {
  id: string; name: string; method: string; coffee: string; water: string;
  ratio: string; grind: string; temperature: string; duration: string;
  steps: string; notes: string; createdAt: string;
};
