import ColorTheme from "@/pages/ColorTheme.vue";
import HomeView from "@/pages/HomeView.vue";
import MockView from "@/pages/MockView.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes=[
    { name:'home',path:'/',component:HomeView},
    { name:'theme' ,path:'/theme',component:ColorTheme},
    {name:'mock',path:'/mock',component:MockView}
]

const router=createRouter({
    history:createWebHistory(),
    routes,
})

export default router