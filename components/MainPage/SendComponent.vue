<template>
  <div class="container">
    <button class="myButton">Нажми меня</button>
  </div>
</template>

<style scoped>
.container{
  display: flex;
  justify-content: center;
  align-items: center;
}
.myButton {
  background-color: #2D9A86;
  color: #fff;
  border: none;
  width: 90%;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.myButton:hover {
  background-color: #267766;
}
</style>
