import React from 'react';
import type { TextFieldSchema } from '../../../types/formSchema';

interface TextAreaInputProps {
  field: TextFieldSchema;
  value: string;
  onChange: (value: string) => void;
}

export const TextAreaInput: React.FC<TextAreaInputProps> = ({ field, value, onChange }) => (
  <textarea
    className="form-input form-textarea"
    value={value ?? ''}
    onChange={e => onChange(e.target.value)}
    placeholder={field.placeholder}
    maxLength={field.maxLength}
    rows={3}
  />
);
