import {createWebHistory,createRouter} from "vue-router"
import LoginPage from './components/LoginPage.vue' ;
import SignUp from './components/SignUp.vue' ;
import NotFound from './components/NotFound.vue';
import HomeVue from './components/HomeVue.vue'
import AddResturant from './components/AddResturant.vue'
import UpdateResturant from './components/UpdateResturant.vue'
const routes=[
    {
        name:'Login',
        path:'/LoginPage',
        component:LoginPage
    },{
        name:'SignUp',
        path:'/',
        component:SignUp
    },{
        name:'Home',
        path:'/home',
        component:HomeVue
    }
    ,{
        name:'AddResturant',
        path:'/add',
        component:AddResturant
    },{
        name:'UpdateResturant',
        path:'/update/:id',
        component:UpdateResturant,
        props:true
    },
    
    { name:"NotFound",path: "/:pathMatch(.*)*", component: NotFound },                                                                                                                                                       

];

const router=createRouter({
    history:createWebHistory(),
    routes
});

export default router;
