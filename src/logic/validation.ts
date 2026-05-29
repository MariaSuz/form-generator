import type { FormFields } from "./formTypes";

type Rule = (value: any) => boolean | string;

export const getValidationRules = (field: FormFields) => {
  const rules: Rule[] = [];

  // Проверка обязательного поля
  if (field.required) {
    rules.push((value) => {
      return !!value || "Поле обязательно для заполнения";
    });
  }

  // Проверка минимальной длины
  if (field.minLength) {
    rules.push((value) => {
      if (!value && !field.required) return true;
      return (
        (value?.length || 0) >= field.minLength! ||
        `Минимальная длина ${field.minLength} символов`
      );
    });
  }

  // Проверка максимальной длины
  if (field.maxLength) {
    rules.push((value) => {
      if (!value && !field.required) return true;
      return (
        (value?.length || 0) <= field.maxLength! ||
        `Максимальная длина ${field.maxLength} символов`
      );
    });
  }

  // Проверка по регулярному выражению
  if (field.pattern) {
    rules.push((value) => {
      if (!value && !field.required) return true;
      const regex = new RegExp(field.pattern!);
      return regex.test(value) || `Некорректный формат поля "${field.label}"`;
    });
  }

  return rules;
};
