<template>
  <div>
    <h3>computed 计算属性示例</h3>
    <!-- v-model 双向绑定基本 ref 值 -->
    <el-input-number v-model="num" />
    <!-- computed 创建一个依赖 num 的计算属性，只有 num 改变时才重新计算 -->
    <p>平方：{{ squared }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// num 是一个基本的响应式引用
const num = ref(0);

// squared 是一个计算属性
const squared = computed(() => num.value * num.value);
</script>

<style scoped>
div {
  margin: 12px 0;
}
</style>