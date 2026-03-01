import { defineStore } from 'pinia';

// 管理布局相关的全局状态，例如侧边栏折叠/展开和主题
export const useLayoutStore = defineStore('layout', {
  state: () => ({
    isCollapsed: false,
    theme: 'light',
    // 侧边栏尺寸
    sidebarWidth: '220px',
    sidebarCollapsedWidth: '64px'
  }),
  actions: {
    toggleCollapse() {
      this.isCollapsed = !this.isCollapsed;
    },
    setCollapsed(collapsed) {
      this.isCollapsed = collapsed;
    },
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
    },
    applyTheme() {
      document.documentElement.setAttribute('data-theme', this.theme);
      try { localStorage.setItem('theme', this.theme); } catch (e) {}
    },
    // 方便外部读取宽度
    getSidebarWidth() {
      return this.isCollapsed ? this.sidebarCollapsedWidth : this.sidebarWidth;
    },
    init() {
      // 初始化折叠状态（根据窗口宽度）
      this.isCollapsed = window.innerWidth < 768;
      // 恢复主题
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') this.theme = saved;
      } catch (e) {}
      this.applyTheme();
      // 监听变化
      window.addEventListener('resize', () => {
        this.isCollapsed = window.innerWidth < 768;
      });
    }
  }
});