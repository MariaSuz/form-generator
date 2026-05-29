<template>
  <VForm
    class="form-generator"
    ref="formRef"
    @submit.prevent="submit"
  >
    <div class="form-container">
      <div
        v-for="field in schema.fields"
        :key ="field.model"
        class="form-field"
      >
       <VTextField
          v-if="field.type === FieldType.TEXT"
          :model-value="modelValue[field.model]"
          @update:model-value="updateField(field.model, $event)"
          :label="field.label"
          clearable
          :rules="getValidationRules(field)"
       />
       <VTextField
          v-else-if="field.type === FieldType.EMAIL"
          :model-value="modelValue[field.model]"
          @update:model-value="updateField(field.model, $event)"
          :label="field.label"
          type="email"
          clearable
          :rules="getValidationRules(field)"
       />
       <VTextField
          v-else-if="field.type === FieldType.PASSWORD"
          :model-value="modelValue[field.model]"
          @update:model-value="updateField(field.model, $event)"
          :label="field.label"
          type="password"
          clearable
          :rules="getValidationRules(field)"
       />
        <VTextarea
          v-else-if="field.type === FieldType.TEXTAREA"
          :model-value="modelValue[field.model]"
          @update:model-value="updateField(field.model, $event)"
          :label="field.label"
          clearable
          :rules="getValidationRules(field)"
        />
       <VSelect
          v-else-if="field.type === FieldType.SELECT"
          :model-value="modelValue[field.model]"
          @update:model-value="updateField(field.model, $event)"
          :label="field.label"
          :items="field.options"
          :rules="getValidationRules(field)"
       />
       <VCheckbox
          v-else-if="field.type === FieldType.CHECKBOX"
          :model-value="modelValue[field.model]"
          @update:model-value="updateField(field.model, $event)"
          :label="field.label"
          :rules="getValidationRules(field)"
       />
       <div v-else>
          <VAlert type="warning">
            Неизвестный тип поля: {{ field.type }}
          </VAlert>
        </div>
      </div>
      <VBtn
        type="submit"
        size="large"
        color="primary"
      >
        Показать результат формы
      </VBtn>
    </div>
  </VForm>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { FieldType } from '../logic/constants';
import type { FormFields } from '../logic/formTypes';
import { getValidationRules } from '../logic/validation';

const props = defineProps<{
  schema: { fields: FormFields[] };
  modelValue: any;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Record<string, any>): void;
}>();

const formRef = ref<any>(null);
const isFormValid = ref(false);

const updateField = (model: string, value: any) => {
  const newData = { ...props.modelValue, [model]: value };
  emit('update:modelValue', newData);
};

const submit = async () => {
  const result = await formRef.value?.validate();
  if (result?.valid) {
    alert('Данные формы:' + JSON.stringify(props.modelValue));
  }
}

const checkValidation = async () => {
  const result = await formRef.value?.validate();
  isFormValid.value = result?.valid || false;
}

watch(props.modelValue, () => {
  checkValidation();
},
  { deep: true }
);
</script>
<style scoped>
.form-generator {
  max-width: 600px;
  margin: 0 auto;
}
</style>