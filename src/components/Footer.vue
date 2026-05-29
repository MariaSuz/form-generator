<template>
  <VFooter
    class="footer"
    app
  >
    <div class="footer-content">
      <span>Разработчик: </span>
      <VBtn
        href="https://github.com/MariaSuz"
        target="_blank"
        variant="plain"
        color="primary"
        density="compact"
        prepend-icon="mdi-github"
      >
        MariaSuz
      </VBtn>
    </div>
  </VFooter>
</template>

<script setup lang="ts">
</script>

<style scoped>
.footer {
  background-color: #fafafa;
  border-top: 1px solid #e0e0e0;
  padding: 16px 0;
}
.footer-content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 24px;
  font-size: 14px;
  color: #6b6b6b;
}
</style>