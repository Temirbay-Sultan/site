<template>
  <div class="container">
    <HeaderComponent />
    <MainPageCard />
    <MainPageSendComponent />
    <MainPageMoney />
  </div>
</template>

<script setup lang="ts">
import HeaderComponent from './components/Header/HeaderComponent.vue'
</script>

<style scoped lang="scss">
.container{
    background-color: #1D2E3E;
    height: 100%;
    padding-bottom: 50px;
}

</style>
