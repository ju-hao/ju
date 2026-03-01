<template>
  <div class="counter">
    <h3>计数器示例</h3>
    <!-- 使用 Element Plus 按钮 -->
    <el-button @click="decrement">-</el-button>
    <span>{{ count }}</span>
    <el-button @click="increment">+</el-button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// ref 用于创建一个响应式的基本类型
const count = ref(0);

// 增减函数直接操作 count.value
const increment = () => count.value++;
const decrement = () => count.value--;
</script>

<style scoped>
.counter {
  margin: 16px 0;
}
.counter span {
  margin: 0 8px;
}
</style>