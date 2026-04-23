import React from 'react';
import type { NodeFormSchema, FieldSchema } from '../../types/formSchema';
import { FormField } from '../shared/FormField';
import { TextInput } from './fields/TextInput';
import { TextAreaInput } from './fields/TextAreaInput';
import { SelectInput } from './fields/SelectInput';
import { NumberInput } from './fields/NumberInput';
import { BooleanInput } from './fields/BooleanInput';
import { DateInput } from './fields/DateInput';
import { KeyValueEditor } from './fields/KeyValueEditor';
import { DynamicParamFields } from './fields/DynamicParamFields';

// ─── FormRenderer ────────────────────────────────────────────────────────────
// Generic schema-driven form renderer. No per-node-type components needed.

interface FormRendererProps {
  schema: NodeFormSchema;
  values: Record<string, unknown>;
  errors: Record<string, string>;
  onChange: (key: string, value: unknown) => void;
}

function renderFieldByType(
  field: FieldSchema,
  values: Record<string, unknown>,
  onChange: (key: string, value: unknown) => void,
) {
  switch (field.type) {
    case 'text':
      return (
        <TextInput
          field={field}
          value={values[field.key] as string}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'textarea':
      return (
        <TextAreaInput
          field={field}
          value={values[field.key] as string}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'select':
      return (
        <SelectInput
          field={field}
          value={values[field.key] as string}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'number':
      return (
        <NumberInput
          field={field}
          value={values[field.key] as number}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'boolean':
      return (
        <BooleanInput
          field={field}
          value={values[field.key] as boolean}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'date':
      return (
        <DateInput
          field={field}
          value={values[field.key] as string}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'key-value':
      return (
        <KeyValueEditor
          field={field}
          value={values[field.key] as Record<string, string>}
          onChange={v => onChange(field.key, v)}
        />
      );
    case 'dynamic-params':
      return (
        <DynamicParamFields field={field} values={values} onChange={onChange} />
      );
  }
}

const FormRendererComponent: React.FC<FormRendererProps> = ({
  schema,
  values,
  errors,
  onChange,
}) => {
  return (
    <div className="form-renderer">
      {schema.map(field => {
        // Conditional visibility
        if (field.visible && !field.visible(values)) return null;

        // Dynamic params are self-labeling
        if (field.type === 'dynamic-params') {
          return (
            <div key={field.key} className="form-renderer__field">
              {renderFieldByType(field, values, onChange)}
            </div>
          );
        }

        return (
          <FormField
            key={field.key}
            label={field.label}
            error={errors[field.key]}
            required={field.required}
            helpText={field.helpText}
          >
            {renderFieldByType(field, values, onChange)}
          </FormField>
        );
      })}
    </div>
  );
};

export const FormRenderer = React.memo(FormRendererComponent);
