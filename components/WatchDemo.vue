<template>
  <div>
    <h3>watch 侦听示例</h3>
    <!-- 侦听 text 引用的变化 -->
    <el-input v-model="text" placeholder="输入内容观看变化" />
    <!-- message 会在 watch 回调中更新 -->
    <p>{{ message }}</p>

  <h3>watchEffect 示例</h3>
  <el-input v-model="effectText" placeholder="输入内容由 watchEffect 观察" />
  <p>{{ effectMessage }}</p>
  </div>
</template>

<script setup>
import { ref, watch, watchEffect } from 'vue';

const text = ref('');
const message = ref('');

// watch 用于观察响应式数据的变化
watch(text, (newVal) => {
  message.value = `你刚刚输入：${newVal}`;
});

// watchEffect 自动收集依赖
const effectText = ref('');
const effectMessage = ref('');
watchEffect(() => {
  effectMessage.value = effectText.value
    ? `watchEffect 观察到：${effectText.value}`
    : '';
});
</script>

<style scoped>
div { margin: 12px 0; }
</style>