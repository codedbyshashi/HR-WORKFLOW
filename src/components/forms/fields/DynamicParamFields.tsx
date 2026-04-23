import React, { useState, useEffect } from 'react';
import type { DynamicParamsFieldSchema } from '../../../types/formSchema';
import { FormField } from '../../shared/FormField';

interface DynamicParamFieldsProps {
  field: DynamicParamsFieldSchema;
  values: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
}

export const DynamicParamFields: React.FC<DynamicParamFieldsProps> = ({
  field,
  values,
  onChange,
}) => {
  const [paramNames, setParamNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const dependencyValue = values[field.dependsOn] as string;

  useEffect(() => {
    if (!dependencyValue) {
      setParamNames([]);
      return;
    }
    setLoading(true);
    field.paramResolver(dependencyValue).then(names => {
      setParamNames(names);
      setLoading(false);
    });
  }, [dependencyValue, field]);

  const params = (values[field.key] as Record<string, string>) ?? {};

  if (!dependencyValue) {
    return <span className="form-hint">Select an action to see parameters</span>;
  }

  if (loading) {
    return <span className="form-hint">Loading parameters...</span>;
  }

  if (paramNames.length === 0) {
    return <span className="form-hint">No parameters required</span>;
  }

  return (
    <div className="dynamic-params">
      {paramNames.map(name => (
        <FormField key={name} label={name} required>
          <input
            className="form-input"
            value={params[name] ?? ''}
            onChange={e =>
              onChange(field.key, { ...params, [name]: e.target.value })
            }
            placeholder={`Enter ${name}...`}
          />
        </FormField>
      ))}
    </div>
  );
};
