import React from 'react';
import type { BooleanFieldSchema } from '../../../types/formSchema';

interface BooleanInputProps {
  field: BooleanFieldSchema;
  value: boolean;
  onChange: (value: boolean) => void;
}

export const BooleanInput: React.FC<BooleanInputProps> = ({ field, value, onChange }) => (
  <label className="form-checkbox">
    <input
      type="checkbox"
      checked={value ?? false}
      onChange={e => onChange(e.target.checked)}
    />
    <span className="form-checkbox__label">{field.placeholder || 'Enabled'}</span>
  </label>
);
