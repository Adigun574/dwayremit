import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./style.css";

// Mount with router so <router-view> and <router-link> work globally
createApp(App).use(router).mount("#app");
