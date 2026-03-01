import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
// 按需异步加载 Element Plus 以实现分包
import { createPinia } from 'pinia';

const app = createApp(App);
app.use(router);
app.use(createPinia()); // 注册 Pinia 状态管理

/**
 * 异步设置 Element Plus 组件库
 * 采用动态导入的方式加载 Element Plus 及其样式
 * 确保在样式和组件库都加载完成后再挂载应用
 */
async function setupElement() {
  // 使用 Promise.all 并行加载 Element Plus 组件库和其样式文件
  // 这样可以提高加载效率，避免串行加载导致的性能问题
  const [{ default: ElementPlus },] = await Promise.all([
    import('element-plus'), // 动态导入 Element Plus 组件库
    import('element-plus/dist/index.css') // 动态导入 Element Plus 样式文件
  ]);
  
  // 将 Element Plus 注册到 Vue 应用实例中
  // 这样在整个应用中就可以使用 Element Plus 的组件了
  app.use(ElementPlus);
  
  // 只有在样式和插件都加载完成后挂载应用
  // 确保应用启动时所有必要的资源都已准备就绪
  app.mount('#app');
}
setupElement();