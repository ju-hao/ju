import { defineStore } from 'pinia';

// 一个简单的计数状态示例，用于演示 Pinia 的使用
// state 定义状态，actions 定义可以修改状态的方法
export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment() {
      this.count++;
    },
    decrement() {
      this.count--;
    }
  }
});