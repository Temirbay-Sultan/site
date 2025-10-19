<script setup lang="ts">
import MailIcon from '~/assets/images/MailIcon.vue'
import PushIcon from '~/assets/images/PushIcon.vue'
</script>

<template>
  <div class="card">
    <p class="card__title">Баланс на счету</p>
    <div class="card__sum">₸60,458.99</div>
    <div class="card__icons">
      <div class="card__pushed">
        <PushIcon class="card__icon" />
        <p class="card__text">Отправлено</p>
      </div>
      <div class="card__get">
        <MailIcon class="card__icon" />
        <p class="card__text2">Получено</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.card {
  background-color: #1a6557;
  margin: 10px 10px;
  height: 240px;
  border-radius: 30px;
  &__title {
    padding: 29px 0 0 29px;
    font-size: 25px;
    color: #70878d;
    font-weight: 500;
  }

  &__sum {
    padding: 0 32px;
    display: flex;
    color: #EEFE6D;
    justify-content: center;
    align-items: center;
    font-size: 63px;
    font-weight: 700;
  }

  &__icons {
    display: flex;
    padding-top: 10px;
    justify-content: space-around;
  }

  &__text {
    font-size: 13px;
    color: white;
  }

  &__text2 {
    font-size: 13px;
    color: black;
  }
  &__pushed {
    width: 126px;
    height: 56px;
    display: flex;
    border-radius: 20px;
    background-color: #2d9a86;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  &__icon {
    width: 20px;
    height: 20px;
  }

  &__get {
    width: 126px;
    height: 56px;
    display: flex;
    border-radius: 20px;
    background-color: #2d9a86;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
}
</style>
