<template>
  <BaseLayout />
</template>

<script>
import BaseLayout from './layouts/BaseLayout.vue';
export default {
  name: 'App',
  components: { BaseLayout }
};
</script>

<style>
:root{
  --bg:#f4f7fa;
  --sidebar:#1f2d3a;
  --accent:#42b983;
  --card:#ffffff;
  --muted:#6b7280;
}
html,body{
  height:100%;
}
body{
  margin:0;
  padding:0;
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
  background:var(--bg);
  color:#111827;
}
a{color:var(--accent)}

/* 卡片默认样式 */
.tutorial-card {
  margin: 20px auto;
  max-width: 800px;
  padding: 20px;
  background: var(--card);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

/* 限制主内容宽度并居中 */
.el-main .page-wrapper { max-width: 960px; margin: 0 auto; }

/* 全局标题样式 */
h1, h2, h3, h4 { color: var(--sidebar); }
h2 { font-size: 2rem; margin-bottom: 1rem; }

/* 代码块样式 */
pre { background: var(--card); padding: 12px; border-radius:4px; overflow-x:auto; }
code { font-family: 'Source Code Pro', monospace; }

/* 深色主题变量 */
:root[data-theme="dark"], [data-theme="dark"] {
  --bg: #0b1220;
  --sidebar: #0f1724;
  --accent: #60a5fa;
  --card: #0f1724;
  --muted: #9ca3af;
  color-scheme: dark;
}
</style>