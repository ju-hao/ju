<template>
  <BaseCard>
    <h3>表单与验证</h3>
    <p>Element Plus 的表单可以配合校验规则使用，实现用户输入验证。</p>
    <p>使用 Element Plus 的 <code>el-form</code> 配合 <code>v-model</code> 实现表单绑定和校验。</p>
    <pre v-pre>
&lt;el-form :model="form"&gt;
  &lt;el-form-item label="邮箱"&gt;
    &lt;el-input v-model="form.email" /&gt;
  &lt;/el-form-item&gt;
&lt;/el-form&gt;
    </pre>
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import FormDemo from '../../components/FormDemo.vue';
export default { name: 'FormTutorial', components: { BaseCard, FormDemo } };
</script>

<style scoped>div { padding: 12px 0; }</style>