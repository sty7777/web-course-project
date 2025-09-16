<script lang="ts" setup>
import { onMounted, ref } from 'vue';

const list = ref<ZhiHuHot[]>([]);

const api = 'https://m1.apifoxmock.com/m1/7074910-0-default'
const getData = async () => {
  const url = `${api}/zhihuHot/list`
  let response = await fetch(url);
  const res: ZhiHuHotList = await response.json();
  list.value = res.data;
};

onMounted(() => {
  getData();
});

const toggleHot = (id: number) => {
  window.open(`https://www.zhihu.com/question/${id}`);
};
</script>

<template>
  <div v-for="item in list" :key="item.id">
    <div class="hot">
        {{ item.target.title }}
        <img :src="item.children[0].thumbnail">
    </div>
  </div>
</template>
<style scoped>
.hot{
    background-color: blueviolet;
    margin: 4px 0;
    padding: 12px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap:8px;
}
img{
    width: 200px;
    aspect-ratio: 4/3;
    margin-left: auto;
}

</style>