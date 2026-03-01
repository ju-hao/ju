<template>
  <BaseCard>
    <h3>响应式：`ref` 与 `reactive`</h3>
    <p>Vue 的响应式系统使用 Proxy 实现，当你创建一个响应式对象或引用时，
    Vue 会在读取或修改属性时进行跟踪。下面演示两种常见用法。</p>
    <p>简介：
      - `ref` 用于基本类型或单一引用。
      - `reactive` 用于将对象转换为响应式对象。
    </p>
    <pre>
// ref 示例
const count = ref(0);
count.value++;

// reactive 示例
const state = reactive({ name: 'Tom', age: 18 });
state.age++;

// toRef / toRefs 用来将对象属性抽离为 ref
const foo = toRef(state, 'name');
const { age } = toRefs(state);

// shallowRef 与 markRaw
const big = shallowRef({ nested: {} }); // 嵌套不响应
const obj = markRaw(window.Math); // 标记为非响应式
    </pre>
    <p>注意：在模板中直接使用 `count`（不需 `.value`）。</p>

    <!-- 示例组件 -->
    <h4>实战演示</h4>
    <Counter />
    <ReactiveDemo />
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import Counter from '../../components/Counter.vue';
import ReactiveDemo from '../../components/ReactiveDemo.vue';
export default { name: 'ReactiveTutorial', components: { BaseCard, Counter, ReactiveDemo } };
</script>

<style scoped>div { padding: 12px 0; }</style>