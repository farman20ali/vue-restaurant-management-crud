<template>
  <HeaderVue v-if="check()" />
  <div class="home-container">
    <div class="welcome">
      <h2>Welcome, {{ user?.name || 'Guest' }}!</h2>
      <p>Enjoy managing your restaurants with a modern interface.</p>
    </div>
    <div class="table-responsive">
      <table class="styled-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>Contact</th>
            <th>Delete</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in list" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.address }}</td>
            <td>{{ item.contact }}</td>
            <td><button class="delete-btn" @click="deleteId(item.id)">Delete</button></td>
            <td><router-link class="update-link" :to="`/update/` + item.id">Update</router-link></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import VueCookie from "vue-cookie";
import HeaderVue from "./Header.vue";
import api from "../api";
export default {
  components: { HeaderVue },
  data() {
    return {
      user: null,
      list: null,
      value: false,
    };
  },
  async created() {
    this.loaddata();
  },
  methods: {
    async deleteId(id) {
      let result = await api.delete(`/resturant/${id}`);
      console.log(result);
      this.loaddata();
    },
    async check() {
      let value = false;
      this.user = JSON.parse(VueCookie.get("user-info"));
      if (VueCookie.get("user-info") != null) {
        value = true;
      }
      return value;
    },
    async loaddata() {
      let result = await api.get("/resturant");
      this.list = result.data;
    },
  },
  async mounted() {
    // if(localStorage.getItem('user-info')==null){
    //   this.$router.push('/')
    // }
    if (!this.user) {
      this.$router.push("/");
    }
  },
};
</script>

<style>
<style scoped>
.home-container {
  max-width: 900px;
  margin: 40px auto;
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.08);
}
.welcome {
  text-align: center;
  margin-bottom: 32px;
}
.table-responsive {
  overflow-x: auto;
}
.styled-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
  overflow: hidden;
}
.styled-table th, .styled-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #e0e0e0;
  text-align: left;
}
.styled-table th {
  background: #1976d2;
  color: #fff;
}
.styled-table tr:last-child td {
  border-bottom: none;
}
.delete-btn {
  background: #e53935;
  color: #fff;
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}
.delete-btn:hover {
  background: #b71c1c;
}
.update-link {
  color: #1976d2;
  text-decoration: underline;
  font-weight: 500;
}
.update-link:hover {
  color: #0d47a1;
}
</style>
