import React from 'react';
import type { KeyValueFieldSchema } from '../../../types/formSchema';

interface KeyValueEditorProps {
  field: KeyValueFieldSchema;
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
}

export const KeyValueEditor: React.FC<KeyValueEditorProps> = ({ field, value, onChange }) => {
  const pairs = Object.entries(value ?? {});

  const handleKeyChange = (oldKey: string, newKey: string) => {
    const entries = Object.entries(value ?? {});
    const updated: Record<string, string> = {};
    for (const [k, v] of entries) {
      updated[k === oldKey ? newKey : k] = v;
    }
    onChange(updated);
  };

  const handleValueChange = (key: string, newValue: string) => {
    onChange({ ...value, [key]: newValue });
  };

  const addPair = () => {
    const key = `key_${Date.now()}`;
    onChange({ ...value, [key]: '' });
  };

  const removePair = (key: string) => {
    const updated = { ...(value ?? {}) };
    delete updated[key];
    onChange(updated);
  };

  return (
    <div className="kv-editor">
      {pairs.map(([k, v]) => (
        <div key={k} className="kv-editor__row">
          <input
            className="form-input kv-editor__key"
            value={k}
            onChange={e => handleKeyChange(k, e.target.value)}
            placeholder={field.keyPlaceholder ?? 'Key'}
          />
          <input
            className="form-input kv-editor__value"
            value={v}
            onChange={e => handleValueChange(k, e.target.value)}
            placeholder={field.valuePlaceholder ?? 'Value'}
          />
          <button
            className="kv-editor__remove"
            onClick={() => removePair(k)}
            type="button"
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
      <button className="kv-editor__add" onClick={addPair} type="button">
        + Add field
      </button>
    </div>
  );
};
