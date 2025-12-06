<template>
  <HeaderVue v-if="check()" />
  <div class="form-container">
    <h3>Add Restaurant</h3>
    <input type="text" v-model="resturant.name" placeholder="Enter company name" />
    <input type="text" v-model="resturant.address" placeholder="Enter address" />
    <input type="number" v-model="resturant.contact" placeholder="Enter contact" />
    <button class="form-btn" type="button" @click="Add()" :disabled="!canAdd">Add</button>
  </div>
  
</template>

<script>
import VueCookie from "vue-cookie";
import HeaderVue from "./Header.vue";
import api from "../api";
import { showToast } from '../toast';
export default {
  components: { HeaderVue },
  data() {
    return {
      loading: false,
      errors: [],
      list: [],
      resturant: {
        name: "",
        contact: "",
        address: "",
      },
    };
  },
  computed: {
    canAdd() {
      return (
        !this.loading &&
        this.resturant.name.length > 0 &&
        this.resturant.address.length > 0 &&
        String(this.resturant.contact).length > 0
      );
    },
  },
  methods: {
    async Add() {
      try {
        this.loading = true;
        let response = await api.post("/resturant", this.resturant);
        this.list = response.data;
        if (this.list.name && this.list.name.length > 0) {
          showToast("Restaurant added successfully!", 'success');
          this.$router.push('/Home');
        }
      } catch (e) {
        this.errors.push(e);
        showToast("Failed to add restaurant.", 'error');
      } finally {
        this.loading = false;
      }
    },
    check() {
      let value = false;
      if (VueCookie.get("user-info") != null) {
        value = true;
      }
      return value;
    },
    
  },
  mounted() {
    // if(localStorage.getItem('user-info')==null){
    //   this.$router.push('/')
    // }
    if (VueCookie.get("user-info") == null) {
      this.$router.push("/");
    }
  },
};
</script>

<style scoped>
.form-container {
  max-width: 400px;
  margin: 40px auto;
  padding: 32px 24px 24px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.form-container h3 {
  margin-bottom: 24px;
  color: #1976d2;
}
.form-container input {
  width: 100%;
  margin: 10px 0;
  padding: 10px 12px;
  border: 1px solid #d0d0d0;
  border-radius: 6px;
  font-size: 1rem;
}
.form-btn {
  width: 100%;
  margin: 18px 0 0 0;
  padding: 10px 0;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.form-btn:disabled {
  background: #90caf9;
  cursor: not-allowed;
}
.form-btn:hover:not(:disabled) {
  background: #0d47a1;
}
</style>
