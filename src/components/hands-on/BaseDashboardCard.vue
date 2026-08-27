<script setup>
defineProps({
  title: { type: String, default: '' },
})
</script>

<template>
  <el-card class="dashboard-card" shadow="hover">
    <template v-if="title" #header>{{ title }}</template>
    <slot />
  </el-card>
</template>

<style scoped>
.dashboard-card {
  margin-bottom: 15px;
}
</style>
