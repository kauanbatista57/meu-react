import axios from "axios";

//base da url:https://api.themoviedb.org/3/
//url da api:/movie/now_playing?api_key=52bcb12769f88879c445b1ea17052bb2

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
});

export default api;