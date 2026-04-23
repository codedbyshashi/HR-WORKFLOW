import React from 'react';
import type { NumberFieldSchema } from '../../../types/formSchema';

interface NumberInputProps {
  field: NumberFieldSchema;
  value: number;
  onChange: (value: number) => void;
}

export const NumberInput: React.FC<NumberInputProps> = ({ field, value, onChange }) => (
  <input
    type="number"
    className="form-input"
    value={value ?? 0}
    onChange={e => onChange(parseFloat(e.target.value) || 0)}
    min={field.min}
    max={field.max}
    step={field.step}
    placeholder={field.placeholder}
  />
);
