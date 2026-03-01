<script>
import { defineComponent, ref, h } from 'vue';

// 使用 render 函数构造组件
export default defineComponent({
  name: 'RenderDemo',
  setup() {
    const items = ref([1, 2, 3]);
    const add = () => items.value.push(items.value.length + 1);
    return () => h('div', [
      h('h4', 'Render 函数示例'),
      h('ul', items.value.map(i => h('li', `项目 ${i}`))),
      h('el-button', { onClick: add }, '添加项')
    ]);
  }
});
</script>