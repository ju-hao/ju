<template>
  <div>
    <!-- 子组件通过 prop 接收 msg，使用 localMsg 本地复制避免直接修改父数据 -->
    <el-input v-model="localMsg" placeholder="子组件修改并发送" />
    <el-button @click="$emit('update-msg', localMsg)">更新父消息</el-button>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

// 定义 props 接收类型
const props = defineProps({
  msg: String
});

// 本地 ref 用于编辑 prop 值
const localMsg = ref(props.msg);
</script>

<style scoped>
div { margin: 12px 0; }
</style>