import { createRouter, createWebHistory } from 'vue-router';
// 首页也采用懒加载，避免初始包过大

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import(/* webpackChunkName: "dashboard" */ '../views/Dashboard.vue')
  },
  {
    path: '/basics',
    name: 'Basics',
    component: () => import(/* webpackChunkName: "basics" */ '../views/Basics.vue')
  },
  {
    path: '/interview',
    name: 'Interview',
    component: () => import(/* webpackChunkName: "interview" */ '../views/Interview.vue')
  },
  {
    path: '/chat',
    name: 'Chat',
    component: () => import(/* webpackChunkName: "chat" */ '../views/Chat.vue')
  },
  {
    path: '/tutorial',
    name: 'Tutorial',
    component: () => import(/* webpackChunkName: "tutorial" */ '../views/Tutorial.vue'),
    children: [
      { path: 'reactive', component: () => import(/* webpackChunkName: "tutorial-reactive" */ '../views/tutorial/ReactiveTutorial.vue') },
      { path: 'computed', component: () => import(/* webpackChunkName: "tutorial-computed" */ '../views/tutorial/ComputedTutorial.vue') },
      { path: 'watch', component: () => import(/* webpackChunkName: "tutorial-watch" */ '../views/tutorial/WatchTutorial.vue') },
      { path: 'props', component: () => import(/* webpackChunkName: "tutorial-props" */ '../views/tutorial/PropsTutorial.vue') },
      { path: 'pinia', component: () => import(/* webpackChunkName: "tutorial-pinia" */ '../views/tutorial/PiniaTutorial.vue') },
      { path: 'form', component: () => import(/* webpackChunkName: "tutorial-form" */ '../views/tutorial/FormTutorial.vue') },
      { path: 'table-crud', component: () => import(/* webpackChunkName: "tutorial-table-crud" */ '../views/tutorial/TableCrudTutorial.vue') },
      { path: 'advanced', component: () => import(/* webpackChunkName: "tutorial-advanced" */ '../views/tutorial/AdvancedTutorial.vue') }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;