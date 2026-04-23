import React from 'react';
import type { DateFieldSchema } from '../../../types/formSchema';

interface DateInputProps {
  field: DateFieldSchema;
  value: string;
  onChange: (value: string) => void;
}

export const DateInput: React.FC<DateInputProps> = ({ field, value, onChange }) => (
  <input
    type="date"
    className="form-input"
    value={value ?? ''}
    onChange={e => onChange(e.target.value)}
    placeholder={field.placeholder}
  />
);
