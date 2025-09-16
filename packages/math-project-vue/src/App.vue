<script setup lang="ts">
import dayjs from 'dayjs';
import { toggleTheme } from './components/hooks/dark';
import {useRouter } from 'vue-router';
import { computed, inject, onMounted, onUnmounted, ref } from 'vue';
import ZhihuHot from './components/ZhihuHot.vue';
import { $i18n } from './plugins/i18n';

const router=useRouter()
function navto(name: string){
  router.push({ name })
}





const timeStr=ref('')
let timer:number|null|undefined=null

onMounted(()=>{
  timer=setInterval(()=>{
    timeStr.value=dayjs().format("YYYY年MM月DD日 HH:mm:ss")
  },1e3)
})

onUnmounted(()=>{
  timer&&clearInterval(timer)
})


const i18n = inject($i18n)!;

// 现在可以查询字典了
// console.log('hello :>> ', i18n.en.hello);

// 添加语言切换
type Local = "zh" | "en";
const local = ref<Local>("zh");
const $t = computed(() => i18n[local.value]);

const setLocal = (type: Local) => {
  local.value = type;
};






</script>






<template>
  <nav mt-10 flex justify-center gap-2>
    <button h-10 btn @click="setLocal('zh')">中文</button>
    <button h-10 btn @click="setLocal('en')">English</button>
  </nav>

  <h1>{{ $t.hello }} {{ $t.MilkyWay }}</h1>
  <div class="flex justify-between" />
  <nav class="mt-4 flex gap-4">
    <button class="bg-green-500" icon-btn border-none @click="toggleTheme" title="模式" >
      <div i="i-carbon-sun"></div>
    </button>
   <button class="bg-cyan-500" @click="navto('home')" title="首页">
   </button>
     <button class="bg-red-500"  @click="navto('theme')" title="主题" >
   </button>
    <button class="bg-yellow-500"  @click="navto('mock')" title="列表" >
   </button>
    <div
    text="5 teal-600"
    class="flex-center ml-a rounded-md bg-cyan-1 px-3">
    {{ timeStr }}
    </div>
</nav>
 <main>
  <RouterView />
 </main>


 <ZhihuHot/>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

</style>

