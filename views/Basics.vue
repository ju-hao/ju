<template>
  <el-card class="tutorial-card">
    <div class="basics">
      <h2>Vue 3 基础学习</h2>
      <Counter />
      <ReactiveDemo />
      <ComputedDemo />
      <WatchDemo />
      <PropsDemo />
      <FormDemo />
      <TableCrud />
      <PiniaDemo />
    </div>
  </el-card>
</template>

<script>
import Counter from '../components/Counter.vue';
import ReactiveDemo from '../components/ReactiveDemo.vue';
import ComputedDemo from '../components/ComputedDemo.vue';
import WatchDemo from '../components/WatchDemo.vue';
import PropsDemo from '../components/PropsDemo.vue';
import FormDemo from '../components/FormDemo.vue';
import TableCrud from '../components/TableCrud.vue';
import PiniaDemo from '../components/PiniaDemo.vue';

export default {
  name: 'Basics',
  components: { Counter, ReactiveDemo, ComputedDemo, WatchDemo, PropsDemo, FormDemo, TableCrud, PiniaDemo }
};
</script>

<style scoped>
.basics {
  padding: 16px;
}
</style>