import { createRouter, createWebHistory } from "vue-router"
import Accessories from "../views/Accessories.vue"
import Home from "../views/Home.vue"
import Men from "../views/Men.vue"
import Sale from "../views/Sale.vue"
import Women from "../views/Women.vue"

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/women",
    name: "Women",
    component: Women,
  },
  {
    path: "/men",
    name: "Men",
    component: Men,
  },
  {
    path: "/accessories",
    name: "Accessories",
    component: Accessories,
  },
  {
    path: "/sale",
    name: "Sale",
    component: Sale,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
