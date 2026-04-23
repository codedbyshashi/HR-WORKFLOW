import React, { useState, useEffect } from 'react';
import type { SelectFieldSchema } from '../../../types/formSchema';

interface SelectInputProps {
  field: SelectFieldSchema;
  value: string;
  onChange: (value: string) => void;
}

export const SelectInput: React.FC<SelectInputProps> = ({ field, value, onChange }) => {
  const [options, setOptions] = useState<Array<{ value: string; label: string }>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof field.options === 'function') {
      setLoading(true);
      field.options().then(opts => {
        setOptions(opts);
        setLoading(false);
      });
    } else {
      setOptions(field.options);
    }
  }, [field.options]);

  if (loading) {
    return (
      <select className="form-input form-select" disabled>
        <option>Loading...</option>
      </select>
    );
  }

  return (
    <select
      className="form-input form-select"
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};
