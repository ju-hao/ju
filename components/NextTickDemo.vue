<template>
  <div>
    <el-button @click="update">更新并滚动</el-button>
    <div ref="box" style="margin-top:20px; height:100px; overflow:auto; border:1px solid #ccc;">
      <div v-for="n in list" :key="n">行 {{ n }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';

const list = ref([1,2,3]);
const box = ref(null);
const update = async () => {
  list.value.push(list.value.length + 1);
  await nextTick();
  if (box.value) {
    box.value.scrollTop = box.value.scrollHeight;
  }
};
</script>