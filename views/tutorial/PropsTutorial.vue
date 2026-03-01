<template>
  <BaseCard>
    <h3>Props 与组件通信</h3>
    <p>父组件使用 props 向子组件传递数据，子组件通过事件 emit 通知父组件。</p>
    <p>简介：父组件通过 props 向子组件传递数据，子组件通过事件或 emit 与父通信。</p>
    <pre v-pre>
// 父组件
&lt;Child :msg="parentMsg" @update-msg="handler" /&gt;

// 子组件
const props = defineProps({ msg: String });
const emit = defineEmits(['update-msg']);
emit('update-msg', newValue);
    </pre>
    <h4>互动演示</h4>
    <PropsDemo />
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import PropsDemo from '../../components/PropsDemo.vue';
export default { name: 'PropsTutorial', components: { BaseCard, PropsDemo } };
</script>

<style scoped>div { padding: 12px 0; }</style>