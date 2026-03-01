<template>
  <BaseCard>
    <h3>表格 CRUD 解析</h3>
    <p>通过响应式数组与弹窗编辑，实现基本的增删改查逻辑。可与后端接口对接。</p>
    <p>演示如何在内存中维护数据数组并实现增删改查，建议将数据操作封装到服务或 store 中。</p>
    <pre>
// 添加
items.push({ id: nextId++, name: '新项' });
// 编辑
const idx = items.findIndex(i =&gt; i.id === id);
items[idx].name = '更新内容';
// 删除
items.splice(idx, 1);
    </pre>
    <h4>互动演示</h4>
    <TableCrud />
  </BaseCard>
</template>

<script>
import BaseCard from '../../components/BaseCard.vue';
import TableCrud from '../../components/TableCrud.vue';
export default { name: 'TableCrudTutorial', components: { BaseCard, TableCrud } };
</script>

<style scoped>div { padding: 12px 0; }</style>