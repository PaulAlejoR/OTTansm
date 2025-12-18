// Form Types

import { ReactNode } from 'react';

export interface FormValidationRule {
  type: 'required' | 'email' | 'min' | 'max' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  message: string;
  value?: unknown;
  validator?: (value: unknown) => boolean | Promise<boolean>;
}

export interface FormField<T = unknown> {
  name: string;
  label: string;
  type: FormFieldType;
  value: T;
  defaultValue?: T;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  validation?: FormValidationRule[];
  error?: string;
  touched?: boolean;
  dirty?: boolean;
  helperText?: string;
  icon?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  dependencies?: string[];
}

export type FormFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'textarea'
  | 'select'
  | 'multiselect'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'date'
  | 'time'
  | 'datetime'
  | 'file'
  | 'image'
  | 'color'
  | 'range'
  | 'rating'
  | 'autocomplete'
  | 'chips'
  | 'wysiwyg';

export interface FormConfig {
  fields: FormField[];
  initialValues?: Record<string, unknown>;
  validationMode?: 'onSubmit' | 'onChange' | 'onBlur' | 'all';
  resetOnSubmit?: boolean;
  preventSubmitOnEnter?: boolean;
}

export interface FormState {
  values: Record<string, unknown>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  dirty: Record<string, boolean>;
  isValid: boolean;
  isSubmitting: boolean;
  isValidating: boolean;
  submitCount: number;
}

export interface FormHandlers {
  handleChange: (name: string, value: unknown) => void;
  handleBlur: (name: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  handleReset: () => void;
  setFieldValue: (name: string, value: unknown) => void;
  setFieldError: (name: string, error: string) => void;
  setFieldTouched: (name: string, touched: boolean) => void;
  validateField: (name: string) => Promise<string | undefined>;
  validateForm: () => Promise<Record<string, string>>;
}

export interface UseFormReturn extends FormState, FormHandlers {
  getFieldProps: (name: string) => FieldProps;
  getFieldMeta: (name: string) => FieldMeta;
}

export interface FieldProps {
  name: string;
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  disabled?: boolean;
  readOnly?: boolean;
}

export interface FieldMeta {
  error?: string;
  touched: boolean;
  dirty: boolean;
  isValid: boolean;
}

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

export interface FormStep {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  validation?: (values: Record<string, unknown>) => Promise<Record<string, string>>;
  canSkip?: boolean;
}

export interface StepperFormState extends FormState {
  currentStep: number;
  completedSteps: number[];
  canGoNext: boolean;
  canGoPrevious: boolean;
}

export interface StepperFormHandlers extends FormHandlers {
  goToStep: (step: number) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  completeStep: (step: number) => void;
}

export interface FormGroupProps {
  label?: string;
  description?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

export interface FieldArrayHelpers {
  push: (value: unknown) => void;
  remove: (index: number) => void;
  insert: (index: number, value: unknown) => void;
  move: (from: number, to: number) => void;
  swap: (indexA: number, indexB: number) => void;
  replace: (index: number, value: unknown) => void;
}
