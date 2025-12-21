import axios from "axios";

const axiosInstance = axios.create({
    baseURL: 'https://note-sable-nine.vercel.app/api/'
})
export default axiosInstance