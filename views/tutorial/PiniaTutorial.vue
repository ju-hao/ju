<template>
  <BaseCard>
    <h3>Pinia 状态管理</h3>
    <p>Pinia 提供类似 store 的集中式状态管理，支持热重载和类型推导。</p>
    <p>简介：Pinia 是 Vue 官方推荐的状态管理库，使用 defineStore 创建 store。</p>
    <pre>
// 定义 store
export const useCounter = defineStore('counter', {
  state: () =&gt; ({ count: 0 }),
  actions: { increment() { this.count++; } }
});

// 在组件中使用
const store = useCounter();
store.increment();
    </pre>
    <h4>演示组件</h4>
    <PiniaDemo />
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import PiniaDemo from '../../components/PiniaDemo.vue';
export default { name: 'PiniaTutorial', components: { BaseCard, PiniaDemo } };
</script>

<style scoped>div { padding: 12px 0; }</style>