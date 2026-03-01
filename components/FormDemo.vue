<template>
  <div>
    <h3>表单示例</h3>
    <!-- 使用 Element Plus 表单组件示范双向绑定 -->
    <el-form :model="form" label-width="80px">
      <el-form-item label="姓名">
        <el-input v-model="form.name"></el-input>
      </el-form-item>
      <el-form-item label="邮箱">
        <el-input v-model="form.email"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submit">提交</el-button>
      </el-form-item>
    </el-form>
    <p v-if="submitted">已提交：{{ JSON.stringify(form) }}</p>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

// 使用 reactive 创建对象模型
const form = reactive({ name: '', email: '' });
const submitted = ref(false);

const submit = () => {
  // 表单提交后显示内容
  submitted.value = true;
};
</script>

<style scoped>
div { margin: 12px 0; }
</style>