// ─── Field Schema Types ──────────────────────────────────────────────────────
// Declarative field definitions that drive the generic FormRenderer.
// Adding a new field type = add a new interface here + a renderer in fields/.

export type FieldType =
  | 'text'
  | 'textarea'
  | 'select'
  | 'number'
  | 'boolean'
  | 'date'
  | 'key-value'
  | 'dynamic-params';

export interface BaseFieldSchema {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  defaultValue?: unknown;
  visible?: (config: Record<string, unknown>) => boolean;
}

export interface TextFieldSchema extends BaseFieldSchema {
  type: 'text' | 'textarea';
  maxLength?: number;
}

export interface SelectFieldSchema extends BaseFieldSchema {
  type: 'select';
  options:
    | Array<{ value: string; label: string }>
    | (() => Promise<Array<{ value: string; label: string }>>);
}

export interface NumberFieldSchema extends BaseFieldSchema {
  type: 'number';
  min?: number;
  max?: number;
  step?: number;
}

export interface BooleanFieldSchema extends BaseFieldSchema {
  type: 'boolean';
}

export interface DateFieldSchema extends BaseFieldSchema {
  type: 'date';
}

export interface KeyValueFieldSchema extends BaseFieldSchema {
  type: 'key-value';
  keyPlaceholder?: string;
  valuePlaceholder?: string;
}

export interface DynamicParamsFieldSchema extends BaseFieldSchema {
  type: 'dynamic-params';
  dependsOn: string;
  paramResolver: (dependencyValue: string) => Promise<string[]>;
}

export type FieldSchema =
  | TextFieldSchema
  | SelectFieldSchema
  | NumberFieldSchema
  | BooleanFieldSchema
  | DateFieldSchema
  | KeyValueFieldSchema
  | DynamicParamsFieldSchema;

export type NodeFormSchema = FieldSchema[];
