<template>
  <BaseCard>
    <h3>高级 API 示例</h3>
    <p>本页演示了一些 Vue 3 中较少见但重要的 API，包括 <code>toRef</code>/<code>toRefs</code>、<code>shallowRef</code>、<code>markRaw</code>、<code>h/render</code>、<code>teleport</code> 及 <code>nextTick</code>。</p>

    <h4>toRef / toRefs</h4>
    <pre>
const state = reactive({foo: 1, bar: 2});
const fooRef = toRef(state, 'foo');
const { bar } = toRefs(state);
</pre>

    <h4>shallowRef / markRaw</h4>
    <pre>
const obj = shallowRef({ nested: { a: 1 }}); // 嵌套对象非响应式
const thirdParty = markRaw(new SomeLibrary());
</pre>

    <h4>Render 函数</h4>
    <RenderDemo />

    <h4>Teleport</h4>
    <TeleportDemo />

    <h4>nextTick</h4>
    <NextTickDemo />

  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import RenderDemo from '../../components/RenderDemo.vue';
import TeleportDemo from '../../components/TeleportDemo.vue';
import NextTickDemo from '../../components/NextTickDemo.vue';
export default {
  name: 'AdvancedTutorial',
  components: { BaseCard, RenderDemo, TeleportDemo, NextTickDemo }
};
</script>

<style scoped>
pre { background: var(--card); padding: 12px; border-radius:4px; overflow-x:auto; }
</style>