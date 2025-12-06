<template>
  <div class="header">
    <a href="#" v-on:click="this.$router.push('/')">Home</a>
    <a href="#" v-on:click="this.$router.push('/add')">Add Resturant</a>
    <a href="#" v-on:click="Logout()">Logout</a>
  </div>
</template>

<script>
import VueCookie from "vue-cookie";
export default {
  name: "HeaderVue",
  methods: {
    Logout() {
      localStorage.clear();
      VueCookie.delete("user-info");
      this.$router.push("/");
    },
  },
};
</script>

<style>
.header {
  color: azure;
  overflow: hidden;
}

.header a {
  color: deeppink;
  text-align: center;
  padding: 16px 14px;
  float: left;
  font-size: 16px;
  margin: 4px;
  text-decoration: none;
}
</style>
