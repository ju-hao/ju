<template>
  <el-container style="height: 100vh;">

      <el-aside :width="getSidebarWidth()" class="sidebar">
        <div class="logo"><span v-show="!isCollapsed">Vue 学习后台</span></div>
        <el-menu default-active="Dashboard" class="el-menu-vertical-demo" :collapse="isCollapsed" router>
          <el-menu-item index="/">
            <i class="el-icon-menu"></i>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/basics">
            <i class="el-icon-edit"></i>
            <span>Vue 基础</span>
          </el-menu-item>
          <el-menu-item index="/interview">
            <i class="el-icon-question"></i>
            <span>面试题</span>
          </el-menu-item>
          <el-menu-item index="/chat">
            <i class="el-icon-chat-dot-round"></i>
            <span>AI 聊天</span>
          </el-menu-item>
          <el-submenu index="/tutorial">
            <template #title>
              <i class="el-icon-notebook-2"></i>
              <span>Vue 教程</span>
            </template>
            <el-menu-item index="/tutorial/reactive">响应式</el-menu-item>
            <el-menu-item index="/tutorial/computed">计算属性</el-menu-item>
            <el-menu-item index="/tutorial/watch">侦听</el-menu-item>
            <el-menu-item index="/tutorial/props">Props</el-menu-item>
            <el-menu-item index="/tutorial/pinia">Pinia</el-menu-item>
            <el-menu-item index="/tutorial/form">表单</el-menu-item>
            <el-menu-item index="/tutorial/table-crud">表格 CRUD</el-menu-item>
            <el-menu-item index="/tutorial/advanced">高级 API</el-menu-item>
          </el-submenu>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header class="header">
            <div class="header-left">
              <el-button type="text" icon="el-icon-menu" @click="toggleCollapse" class="collapse-btn"></el-button>
              <span class="header-title">后台管理系统</span>
            </div>
            <div class="header-right">
              <el-input placeholder="搜索" size="small" class="header-search" />
              <el-button type="text" icon="el-icon-suitcase-1" @click="toggleTheme" :title="theme==='light'? '切换到深色主题':'切换到浅色主题'">主题
              </el-button>
              <el-avatar size="32" icon="el-icon-user" />
            </div>
        </el-header>
        <el-main>
          <div class="page-wrapper">
            <router-view />
          </div>
        </el-main>
      </el-container>
  </el-container>
</template>

<script>
import { useRouter } from 'vue-router';
import { useLayoutStore } from '../store/layout';

export default {
  name: 'BaseLayout',
  setup() {
    const router = useRouter();
    const layout = useLayoutStore();

    // 确保 store 被初始化一次
    layout.init();

    const go = (path) => {
      router.push(path);
    };

    // 直接代理 store 状态，方法要用箭头函数保持 this 指向
    const toggleCollapse = () => layout.toggleCollapse();
    const toggleTheme = () => {
      layout.toggleTheme();
      layout.applyTheme();
    };
    const getSidebarWidth = () => layout.getSidebarWidth();

    return {
      go,
      isCollapsed: layout.isCollapsed,
      toggleCollapse,
      theme: layout.theme,
      toggleTheme,
      getSidebarWidth
    };
  }
};
</script>

<style lang="less" scoped>
.sidebar {
  // 使用全局变量定义的侧边栏背景色
  background: linear-gradient(180deg, @sidebar-bg, #283741);
  color: #e6eef4;
  padding: 16px 12px;
  &[style*="width: 64px"] {
    padding: 16px 6px;
  }
  /* 覆盖 Element Plus 菜单的默认白色背景 */
  .el-menu {
    background: transparent;
    color: inherit;
    border-right: none; /* 移除边框线 */
  }
  .el-menu-item,
  .el-submenu__title {
    color: #e6eef4;
  }
  .el-menu-item.is-active,
  .el-submenu__title.is-active {
    background: rgba(255,255,255,0.1);
  }
  /* 滑过高亮 */
  .el-menu-item:hover,
  .el-submenu__title:hover {
    background: rgba(255,255,255,0.05);
  }
}

.header {
  display:flex;
  align-items:center;
  justify-content:space-between;
  background:linear-gradient(90deg, rgba(66,185,131,0.12), rgba(66,185,131,0.06));
  line-height:60px;
  padding:0 20px;
  font-size:18px;
  box-shadow:0 1px 0 rgba(16,24,40,0.04);
}
.header-right{display:flex;align-items:center;gap:12px}
.header-search{width:200px}
.logo{font-weight:700;color:var(--card);padding:12px 8px;margin-bottom:8px}
.page-wrapper{padding:20px}
.el-main .page-wrapper > * { background:var(--card); padding:18px; border-radius:8px; box-shadow:0 6px 18px rgba(14,30,37,0.06) }
</style>