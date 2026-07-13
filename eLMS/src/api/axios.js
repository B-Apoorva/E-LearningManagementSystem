//React connection with springboot
//creates http client request
//converts await api.get("/admin/users") to:  GET http://localhost:8080/api/admin/users
//converts the springboot JSON back to JS object response.data
import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:8080/api",
});
export default api;
