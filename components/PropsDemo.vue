<template>
  <div>
    <h3>Props 示例</h3>
    <!-- 将 parentMsg 通过 prop 传递给子组件，并监听 update-msg 事件更新 -->
    <ChildComponent :msg="parentMsg" @update-msg="parentMsg = $event" />
    <p>父组件消息：{{ parentMsg }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import ChildComponent from './PropsChild.vue';

const parentMsg = ref('来自父组件');
</script>

<style scoped>
div { margin: 12px 0; }
</style>