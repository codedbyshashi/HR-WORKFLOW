import React from 'react';
import type { TextFieldSchema } from '../../../types/formSchema';

interface TextInputProps {
  field: TextFieldSchema;
  value: string;
  onChange: (value: string) => void;
}

export const TextInput: React.FC<TextInputProps> = ({ field, value, onChange }) => (
  <input
    type="text"
    className="form-input"
    value={value ?? ''}
    onChange={e => onChange(e.target.value)}
    placeholder={field.placeholder}
    maxLength={field.maxLength}
  />
);
