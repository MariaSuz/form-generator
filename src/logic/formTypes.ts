export interface FormFields {
  type: string;
  label: string;
  model: string;
  required: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  options?: string[];
}
