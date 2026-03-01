<template>
  <div class="tutorial-index">
    <h2 class="tutorial-title">Vue 3 详细教程</h2>
    <el-menu class="tutorial-menu" router :collapse="false" mode="horizontal" background-color="var(--card)" text-color="#606266" active-text-color="var(--accent)">
      <el-menu-item index="/tutorial/reactive">响应式（reactive / ref）</el-menu-item>
      <el-menu-item index="/tutorial/computed">计算属性（computed）</el-menu-item>
      <el-menu-item index="/tutorial/watch">侦听（watch）</el-menu-item>
      <el-menu-item index="/tutorial/props">Props 与 组件通信</el-menu-item>
      <el-menu-item index="/tutorial/pinia">Pinia 状态管理</el-menu-item>
      <el-menu-item index="/tutorial/form">表单与验证</el-menu-item>
      <el-menu-item index="/tutorial/table-crud">表格 CRUD 示例解析</el-menu-item>
      <el-menu-item index="/tutorial/advanced">高级 API 示例</el-menu-item>
    </el-menu>
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'Tutorial'
};
</script>

<style scoped>
.tutorial-index { padding: 24px; background: var(--bg); }
.tutorial-title { text-align: center; margin-bottom: 16px; font-weight: 600; }
.tutorial-menu { margin-bottom: 24px; justify-content: center; border-bottom: 1px solid var(--muted); padding-bottom: 8px; }
/* 深度选择器使用 v-deep 语法以兼容纯 CSS */
.tutorial-menu ::v-deep .el-menu-item {
  padding: 0 16px;
}
.tutorial-menu ::v-deep .el-menu-item.is-active {
  border-bottom: 2px solid var(--accent);
}
</style>