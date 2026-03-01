<template>
  <div>
    <el-button @click="show = !show">
      {{ show ? '隐藏' : '显示' }} 传送内容
    </el-button>
    <teleport to="body">
      <div v-if="show" class="teleported-box">
        我被传送到了 body 元素！
        <el-button size="mini" @click="show = false">关闭</el-button>
      </div>
    </teleport>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const show = ref(false);
</script>

<style scoped>
.teleported-box {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 12px;
  background: #fff;
  border: 1px solid #ccc;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>