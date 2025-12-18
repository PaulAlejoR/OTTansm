// Validation Types

export interface ValidationRule {
  type: ValidationType;
  message: string;
  params?: ValidationParams;
}

export type ValidationType =
  | 'required'
  | 'email'
  | 'url'
  | 'min'
  | 'max'
  | 'minLength'
  | 'maxLength'
  | 'pattern'
  | 'custom'
  | 'matches'
  | 'oneOf'
  | 'number'
  | 'integer'
  | 'positive'
  | 'negative'
  | 'date'
  | 'dateMin'
  | 'dateMax'
  | 'file'
  | 'fileSize'
  | 'fileType';

export interface ValidationParams {
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp | string;
  validator?: (value: unknown) => boolean | Promise<boolean>;
  matches?: string;
  oneOf?: unknown[];
  dateMin?: string | Date;
  dateMax?: string | Date;
  maxFileSize?: number;
  allowedFileTypes?: string[];
  [key: string]: unknown;
}

export interface FormValidationError {
  field: string;
  type: ValidationType;
  message: string;
  value?: unknown;
}

export interface ValidationResult {
  isValid: boolean;
  errors: FormValidationError[];
}

export type Validator<T = unknown> = (value: T) => string | undefined | Promise<string | undefined>;

export type FormValidator = (
  values: Record<string, unknown>
) => Record<string, string> | Promise<Record<string, string>>;

export interface AsyncValidationState {
  isValidating: boolean;
  validationError?: string;
}

// Common validation rules
export const ValidationRules = {
  required: (message = 'This field is required'): ValidationRule => ({
    type: 'required',
    message,
  }),

  email: (message = 'Invalid email address'): ValidationRule => ({
    type: 'email',
    message,
  }),

  url: (message = 'Invalid URL'): ValidationRule => ({
    type: 'url',
    message,
  }),

  minLength: (min: number, message?: string): ValidationRule => ({
    type: 'minLength',
    message: message || `Must be at least ${min} characters`,
    params: { minLength: min },
  }),

  maxLength: (max: number, message?: string): ValidationRule => ({
    type: 'maxLength',
    message: message || `Must be at most ${max} characters`,
    params: { maxLength: max },
  }),

  min: (min: number, message?: string): ValidationRule => ({
    type: 'min',
    message: message || `Must be at least ${min}`,
    params: { min },
  }),

  max: (max: number, message?: string): ValidationRule => ({
    type: 'max',
    message: message || `Must be at most ${max}`,
    params: { max },
  }),

  pattern: (pattern: RegExp, message = 'Invalid format'): ValidationRule => ({
    type: 'pattern',
    message,
    params: { pattern },
  }),

  custom: (validator: (value: unknown) => boolean, message = 'Invalid value'): ValidationRule => ({
    type: 'custom',
    message,
    params: { validator },
  }),

  matches: (field: string, message = 'Fields must match'): ValidationRule => ({
    type: 'matches',
    message,
    params: { matches: field },
  }),

  oneOf: (values: unknown[], message = 'Invalid value'): ValidationRule => ({
    type: 'oneOf',
    message,
    params: { oneOf: values },
  }),
};

// Common regex patterns
export const ValidationPatterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
  phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
  zipCode: /^\d{5}(-\d{4})?$/,
  creditCard:
    /^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|6(?:011|5[0-9]{2})[0-9]{12}|(?:2131|1800|35\d{3})\d{11})$/,
  alphanumeric: /^[a-zA-Z0-9]+$/,
  alphabetic: /^[a-zA-Z]+$/,
  numeric: /^[0-9]+$/,
  username: /^[a-zA-Z0-9_-]{3,16}$/,
  strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};
