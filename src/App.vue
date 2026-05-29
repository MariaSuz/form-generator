<template>
  <VApp class="app">
    <VMain>
      <VContainer>
        <div class="app-header">
          <h1>Генератор формы на основе JSON</h1>
          <p>Автоматическое создание формы из JSON-схемы</p>
        </div>
        <FormGenerator
          :schema="formSchema"
          v-model="formData"
        />
      </VContainer>
    </VMain>
    <Footer />
  </VApp>
</template>

<script setup lang="ts">
import FormGenerator from './components/FormGenerator.vue'
import Footer from './components/Footer.vue'
import { ref } from 'vue';
import formSchema from './data/formSchema.json';
import { FieldType } from './logic/constants';

const createInitialData = () => {
  const data: any = {}

  formSchema.fields.forEach((field: any) => {
    if (field.type === FieldType.CHECKBOX) {
      data[field.model] = false
    }
    else if (field.type === FieldType.SELECT) {
      data[field.model] = field.options[0]
    }
    else {
      data[field.model] = ''
    }
  })

  return data
}

const formData = ref(createInitialData());
</script>

<style scoped>
.app-header {
  text-align: center;
  margin-bottom: 40px;
}

.app-header h1 {
  color: #1976d2;
  margin-bottom: 10px;
  font-size: 28px;
}

.app-header p {
  color: #666;
  font-size: 16px;
}
</style>
