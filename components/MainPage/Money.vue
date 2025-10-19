<template>
  <div class="money">
    <div class="money__line">
      <div class="money__title">Расчет расходов</div>
      <div class="money__subtitle">Неделя</div>
    </div>
    <div class="money__card">
      <div class="money__pass">
        <p class="money__up">₸13,895</p>
        <p class="money__down">От ₸33,944</p>
      </div>

      <div class="money__percentage">42.4%</div>
      <div class="money__spending">Подиски и еда ₸3,809</div>
      <div class="money__spending">Комунальные услуги ₸1,727</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.money {
  margin: 10px;

  &__line {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__title {
    font-size: 20px;
    color: white;
  }
  &__subtitle {
    font-size: 15px;
    color: white;
      }

  &__card {
    margin-top: 10px;
    width: 100%;
    background-color: #2d3947;
    border-radius: 30px;
    height: 300px;
  }

  &__subtitle {
    padding: 10px;
    border-radius: 30px;
    background-color: #273041;
  }

  &__pass {
    display: flex;
    padding-top: 50px;
    justify-content: space-around; // чтобы делить пространство между элементами
    align-items: center;
  }

  &__up {
    font-size: 50px;
    color: white;
  }

  &__down {
    color: #aeb7c4;
  }

  &__percentage {
    font-size: 14px;
    padding-left: 30px;
    color: white;
  }

  &__spending {
    color: white;
    font-size: 16px;
    padding-top: 30px;
    padding-left: 30px;
  }
}
</style>
