<template>
  <div>
    <h3>reactive 对象示例</h3>
    <!-- 使用 <pre> 显示整个对象，观察响应式更新 -->
    <pre>{{ state }}</pre>
    <!-- 直接修改 reactive 对象的属性，会触发视图更新 -->
    <el-button @click="state.count++">增加</el-button>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

// reactive 可以包装一个对象，使其所有属性都变为响应式
const state = reactive({ count: 0 });
</script>
