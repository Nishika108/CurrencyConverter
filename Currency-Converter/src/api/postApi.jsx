import axios from "axios";
const api = axios.create({
baseURL: "https://v6.exchangerate-api.com/v6/d2561e0208e811a268f51b3f",
});

export const currencyConvertor =(fromCurrency,toCyrrency,amount)=>{
    return api.get(`/pair/${fromCurrency}/${toCyrrency}/${amount}`)
}