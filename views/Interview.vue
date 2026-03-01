<template>
  <BaseCard>
    <h2>Vue 3 面试题汇总</h2>
    <ul class="qa-list">
      <li>
        <strong>1. Vue 3 响应式系统与 Vue 2 有何不同？</strong>
        <p>Vue 3 使用 Proxy 实现响应式，解决了 Vue 2 中通过 <code>Object.defineProperty</code> 无法检测新增/删除属性的问题，且在数组、Map、Set 等数据结构上更高效。整体包体积更小，性能也有明显提升。</p>
      </li>
      <li>
        <strong>2. Composition API 与 Options API 有什么优势？</strong>
        <p>Composition API 允许按功能组合逻辑，更易于复用和测试；配合 TypeScript 使用时类型推导更友好。Options API 对于简单组件仍然很直观。</p>
      </li>
      <li>
        <strong>3. ref 与 reactive 的区别？</strong>
        <p><code>ref()</code> 会返回一个带有 <code>.value</code> 的响应式引用，适用于原始值或希望使用 ES2022 的 <code>weak</code> 类型；<code>reactive()</code> 将整个对象变为响应式，一般用于状态对象。不建议对 reactive 解构，否则会丢失响应性。</p>
      </li>
      <li>
        <strong>4. watch 和 watchEffect 的用途？</strong>
        <p><code>watch</code> 可以精确监听一个或多个响应式源并获取新旧值，适合监听变化；<code>watchEffect</code> 会立即运行并自动收集依赖，适合副作用代码，不提供旧值。</p>
      </li>
      <li>
        <strong>5. 如何使用 teleport？</strong>
        <p>通过 <code>&lt;teleport to="selector"&gt;</code> 将子内容渲染到 DOM 中指定位置，常用于模态框、提示层等。目标可以是字符串选择器或元素对象。</p>
      </li>
      <li>
        <strong>6. Vue 3 生命周期钩子变了么？</strong>
        <p>Composition API 中使用 <code>onMounted</code>、<code>onBeforeUnmount</code> 等函数，可在 setup 中任意位置调用。而在 Options API 中名称与 Vue 2 基本一致，新增了 <code>onBeforeMount</code> 等。</p>
      </li>
      <li>
        <strong>7. 怎样创建自定义指令？</strong>
        <p>在应用实例上调用 <code>app.directive('name', { mounted(el){}, updated(el){} })</code> 注册，在模板中使用 <code>v-name</code>。可选钩子包括 bind/inserted/updated/unmounted。</p>
      </li>
      <li>
        <strong>8. Suspense 是什么？</strong>
        <p>用于处理异步组件或异步 setup，带有 <code>&lt;template #fallback&gt;</code> 区块，可在内容准备好前显示加载状态。</p>
      </li>
      <li>
        <strong>9. Provide/Inject 怎么用？</strong>
        <p>祖先组件调用 <code>provide('key', value)</code>，后代组件使用 <code>inject('key')</code> 获取，用于跨层级状态共享，如插件或 library。</p>
      </li>
      <li>
        <strong>10. 如何处理异步组件和路由懒加载？</strong>
        <p>通过 <code>defineAsyncComponent()</code> 创建异步组件，并在路由中使用动态导入（如 <code>() =&gt; import(...)</code>）自动生成懒加载块。</p>
      </li>
      <li>
        <strong>11. toRef 与 toRefs 有何作用？</strong>
        <p><code>toRef()</code> 将响应式对象的某个属性转换为一个独立的 ref，适合在 setup 时解构并保留响应性；<code>toRefs()</code> 则会将整个对象的每个属性都转换为 ref。常搭配 <code>reactive()</code> 使用以解构传递给子组件。</p>
      </li>
      <li>
        <strong>12. computed 有什么特点？</strong>
        <p><code>computed()</code> 创建带缓存的计算属性，只有其依赖发生变化时才重新求值。它既可以用于读写（返回一个具有 getter/setter 的 ref），也可以与 watchContrast/use 来监听依赖。</p>
      </li>
      <li>
        <strong>13. nextTick 用于什么场景？</strong>
        <p><code>nextTick()</code> 在 DOM 更新之后执行回调，常在需获取更新后 DOM 或在数据更新后立即做布局计算时使用，与 Vue 2 相同。</p>
      </li>
      <li>
        <strong>14. shallowRef 和 markRaw 有何作用？</strong>
        <p><code>shallowRef()</code> 创建的 ref 只会对 value 本身进行响应式处理，而不会递归其嵌套属性，适合存储大对象；<code>markRaw()</code> 将对象标记为非响应式，可防止其被 Vue 转换，一般用于第三方库实例。</p>
      </li>
      <li>
        <strong>15. defineProps / defineEmits 是什么？</strong>
        <p>在 <code>&lt;script setup&gt;</code> 中使用的编译宏，分别用于声明组件接收的 props 和发出的事件，编译时会被替换为对应的类型和验证逻辑。</p>
      </li>
      <li>
        <strong>16. 如何使用 h 和 render 函数？</strong>
        <p>Vue 允许使用 <code>h()</code> 创建虚拟节点，这在没有模板或要动态生成内容时非常有用。可以通过 <code>render()</code> 选项或函数式组件手动返回 vnode。</p>
      </li>
    </ul>
  </BaseCard>
</template>

<script>
import BaseCard from '../components/BaseCard.vue';
export default {
  name: 'Interview',
  components: { BaseCard }
};
</script>

<style scoped>
.qa-list { list-style:none; padding:0; }
.qa-list li { margin-bottom: 16px; }
.qa-list strong { display:block; margin-bottom:4px; }
</style>