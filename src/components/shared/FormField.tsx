import React from 'react';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  helpText?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required,
  helpText,
  children,
}) => (
  <div className={`form-field ${error ? 'form-field--error' : ''}`}>
    <label className="form-field__label">
      {label}
      {required && <span className="form-field__required">*</span>}
    </label>
    {children}
    {error && <span className="form-field__error">{error}</span>}
    {helpText && !error && <span className="form-field__help">{helpText}</span>}
  </div>
);
