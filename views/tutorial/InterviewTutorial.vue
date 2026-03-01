<template>
  <BaseCard>
    <h3>Vue 3 面试题</h3>
    <ul class="qa-list">
      <li>
        <strong>1. Vue 3 响应式系统与 Vue 2 有何不同？</strong>
        <p>Vue 3 使用 Proxy 实现响应式，解决了 Vue 2 中通过 Object.defineProperty 无法检测新增/删除属性的问题，并且性能更优。</p>
      </li>
      <li>
        <strong>2. Composition API 与 Options API 有什么优势？</strong>
        <p>Composition API 提供更好的逻辑复用、类型推导和代码组织，尤其在大型组件或复杂逻辑中更清晰。</p>
      </li>
      <li>
        <strong>3. 如何使用 teleports？</strong>
        <p>通过 <code>&lt;teleport to="selector"&gt;</code> 将子组件渲染到 DOM 的其他位置，用于模态框、通知等。</p>
      </li>
      <li>
        <strong>4. Vue 3 的生命周期钩子有哪些变化？</strong>
        <p>名字基本相同，但 Composition API 中使用 onMounted、onBeforeUnmount 等函数，且可以在 setup 中按需调用。</p>
      </li>
      <li>
        <strong>5. 怎么创建并使用自定义指令？</strong>
        <p>使用 <code>app.directive('name', { mounted(el){}, updated(el){} })</code> 注册，然后在模板中以 <code>v-name</code> 使用。</p>
      </li>
    </ul>
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
export default {
  name: 'InterviewTutorial',
  components: { BaseCard }
};
</script>

<style scoped>
.qa-list { list-style:none; padding:0; }
.qa-list li { margin-bottom: 16px; }
.qa-list strong { display:block; margin-bottom:4px; }
</style>