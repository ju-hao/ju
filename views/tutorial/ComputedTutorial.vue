<template>
  <BaseCard>
    <h3>计算属性（computed）</h3>
    <p>计算属性是基于它们的依赖进行缓存的 getter。只有当相关响应式变量发生变化时，计算函数才会重新求值。</p>
    <p>简介：用于基于响应式数据派生出新的值，只有依赖变化时才重新计算。</p>
    <pre>
const num = ref(2);
const squared = computed(() => num.value * num.value);
    </pre>
    <p>场景：缓存复杂计算、替代模板内的复杂表达式。</p>
    <h4>示例演示</h4>
    <Counter />
    <ComputedDemo />
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import Counter from '../../components/Counter.vue';
import ComputedDemo from '../../components/ComputedDemo.vue';
export default { name: 'ComputedTutorial', components: { BaseCard, Counter, ComputedDemo } };
</script>

<style scoped>div { padding: 12px 0; }</style>