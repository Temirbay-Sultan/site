<template>
  <div class="header">
    <div class="header__info">
      <div class="header__block"></div>
      <div class="header__user">
        <p class="header__day">Доброе утро</p>
        <div class="header__name">Ундаганов Нуржан</div>
      </div>
    </div>

      <AiIcon class="header__icon" />
  </div>
</template>

<script setup lang="ts">
import AiIcon from '~/assets/images/AiIcon.vue';
</script>

<style scoped lang="scss">
.header {
  padding: 10px 20px;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  &__block {
    width: 75px;
    height: 70px;
    background: linear-gradient(to bottom, #2d9a86, #0f342d);
    border-radius: 40%;
  }

  &__day{
    font-weight: 700;
    color: #A6B0BD;
  }


  &__name{
    font-weight: 700;
    color: white;
  }

  &__info {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__user {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__icon{
    width: 50px;
    height: 50px;
  }
}
</style>
