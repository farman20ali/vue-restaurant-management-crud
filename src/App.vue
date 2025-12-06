<template>
  <router-view></router-view>
  <ToastMessage/>
</template>

<script>
import ToastMessage from './components/Toast.vue';
export default {
  name: "App",
  components: { ToastMessage },
};
</script>

<style>
body {
  padding: 0%;
  margin: 0%;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
.register input,
.login input {
  width: 300px;
  height: 40px;
  padding-left: 20px;
  display: block;
  margin-bottom: 20px;
  margin-left: auto;
  margin-right: auto;
  border: 2px solid skyblue;
}
.register button,
.login button {
  width: 100px;
  height: 30px;
  margin-bottom: 20px;
  background-color: hotpink;
  color: rgb(147, 235, 135);
  border: 2px solid rgb(80, 80, 204);
}
</style>
