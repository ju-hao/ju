<template>
  <div>
    <h3>表格 CRUD 示例</h3>
    <!-- 简单的内存数组模拟增删改查 -->
    <el-button type="primary" @click="add">新增</el-button>
    <el-table :data="items" style="width: 100%; margin-top:8px;">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="名称" />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button size="mini" @click="edit(row)">编辑</el-button>
          <el-button size="mini" type="danger" @click="remove(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog title="编辑项" :visible.sync="dialogVisible">
      <el-form :model="current">
        <el-form-item label="名称" label-width="80px">
          <el-input v-model="current.name" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

// 模拟自增 id
let nextId = 1;
// items 是响应式数组
const items = reactive([]);
// 控制编辑对话框显示
const dialogVisible = ref(false);
// 当前编辑项数据
const current = reactive({ id: null, name: '' });

const add = () => {
  items.push({ id: nextId++, name: '新项' + nextId });
};
const edit = (row) => {
  current.id = row.id;
  current.name = row.name;
  dialogVisible.value = true;
};
const save = () => {
  const idx = items.findIndex((i) => i.id === current.id);
  if (idx !== -1) {
    items[idx].name = current.name;
  }
  dialogVisible.value = false;
};
const remove = (id) => {
  const idx = items.findIndex((i) => i.id === id);
  if (idx !== -1) items.splice(idx, 1);
};
</script>

<style scoped>
div { margin: 12px 0; }
</style>