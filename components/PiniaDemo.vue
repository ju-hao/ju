<template>
  <div>
    <h3>Pinia 状态管理示例</h3>
    <!-- 使用 store 中的 state 和 actions -->
    <el-button @click="counter.increment">+</el-button>
    <span>{{ counter.count }}</span>
    <el-button @click="counter.decrement">-</el-button>
  </div>
</template>

<script setup>
import { useCounterStore } from '../store/counter';

// 获取计数器 store 实例
const counter = useCounterStore();
</script>

<style scoped>
span { margin: 0 8px; }
</style>