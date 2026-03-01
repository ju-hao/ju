<template>
  <BaseCard>
    <h3>侦听（watch）</h3>
    <p>watch 用于在响应式数据变化时执行副作用，例如异步请求、手动 DOM 操作等；而 <code>watchEffect</code> 则会立即运行一次并自动收集其内部使用的响应式依赖，适合简洁的副作用场景。</p>
    <p>简介：<br>• <code>watch</code> 监听一个或多个响应式源并在其变化时执行回调，可获得新旧值；<br>• <code>watchEffect</code> 不需要显式指定依赖，会追踪函数内使用的响应式数据。</p>
    <pre>
const text = ref('');
watch(text, (newVal, oldVal) =&gt; {
  console.log('changed', oldVal, '→', newVal);
});

// watchEffect 自动收集依赖
const effectText = ref('');
watchEffect(() =&gt; {
  console.log('effect:', effectText.value);
});
    </pre>    <h4>演示组件</h4>
    <WatchDemo />
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import WatchDemo from '../../components/WatchDemo.vue';
export default { name: 'WatchTutorial', components: { BaseCard, WatchDemo } };
</script>

<style scoped>div { padding: 12px 0; }</style>