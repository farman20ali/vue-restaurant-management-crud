<template>
  <div class="auth-container">
    <div class="auth-card">
      <img alt="Vue logo" src="../assets/logo.png" class="logo" />
      <h2>Sign Up</h2>
      <input type="email" v-model="user.email" placeholder="Enter Email" />
      <input type="text" v-model="user.name" placeholder="Enter User Name" />
      <input type="password" v-model="user.password" placeholder="Enter password" />
      <button class="auth-btn" @click="signUp()" :disabled="loading || check()">Sign Up</button>
      <h3 v-if="result" class="error-msg">Invalid User</h3>
      <router-link to="/LoginPage">Already have an account? Sign In</router-link>
    </div>
  </div>
</template>

<script>
import api from "../api";
import VueCookie from "vue-cookie";
import { showToast } from '../toast';

export default {
  name: "SignUpPage",
  data() {
    return {
      result: false,
      loading: true,
      errors: [],
      list: [],
      user: {
        name: "",
        password: "",
        email: "",
      },
    };
  },
  methods: {
    check() {
      let val = true;
      for (const item in this.user) {
        if (this.user[item].length == 0 && this.user[item] == "") {
          val = true;
        } else {
          val = false;
        }
      }
      return val;
    },
    async signUp() {
      try {
        this.loading = true;
        const response = await api.post("/users", this.user);
        this.list = response.data;
        if (this.list && this.user.name.length > 0) {
          showToast("Sign Up Successful", 'success');
          this.$router.push("/Home");
          VueCookie.set("user-info", JSON.stringify(this.list), {
            expires: "1d",
          });
        } else {
          this.result = true;
          showToast("Sign up failed. Please check your details.", 'error');
        }
      } catch (e) {
        this.errors.push(e);
      } finally {
        this.loading = false;
      }
    },
  },
  async mounted() {
    // if(localStorage.getItem('user-info')!=null){
    //   this.$router.push('/Home')
    if (VueCookie.get("user-info") != null) {
      this.$router.push("/Home");
    }
  },
};
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
}
.auth-card {
  background: #fff;
  padding: 32px 28px 24px 28px;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 320px;
}
.logo {
  width: 60px;
  margin-bottom: 16px;
}
.auth-card input {
  width: 100%;
  margin: 8px 0;
  padding: 10px 12px;
  border: 1px solid #d0d0d0;
  border-radius: 6px;
  font-size: 1rem;
}
.auth-btn {
  width: 100%;
  margin: 16px 0 8px 0;
  padding: 10px 0;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.auth-btn:disabled {
  background: #90caf9;
  cursor: not-allowed;
}
.auth-btn:hover:not(:disabled) {
  background: #0d47a1;
}
.error-msg {
  color: #e53935;
  margin-bottom: 8px;
}
.auth-card a {
  color: #1976d2;
  text-decoration: underline;
  font-size: 0.95rem;
}
.auth-card a:hover {
  color: #0d47a1;
}
</style>
