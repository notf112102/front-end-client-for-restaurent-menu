import create_cart from "./draw_cart.js";
import {create_order_type, create_element} from "./draw_order.js";
const food_url = "http://localhost:3000/food"; 
let header = document.getElementsByTagName("header")[0];
let menu=document.getElementsByClassName("menu")[0]; 
let cart_icon = document.getElementsByClassName("cart-icon")[0];
let bd = document.body;  
let open = false, filter = false, id_filter;
let selected_order = [], data;
cart_icon.addEventListener("click", function(){
    this.classList.toggle("active");
    if(!open) { 
        open = true;
        create_cart(open, bd, selected_order, data);
    } else{
        open = false;
        create_cart(open, bd, selected_order, data);
        let order_click = false, order_id, type_click = false, type_id; 
        let order = document.querySelectorAll("header .content .box");
        for(let i =0; i < order.length; i++){
            if(order[i].classList.contains("active")){
                order_click = true; 
                data.order_types.forEach(el => {
                    if(el.order_type == order[i].children[0].textContent){
                        order_id = el.id; 
                    } 
                })
                break;
            }
        }
        let type = document.querySelectorAll(".menu .content .box");
        for(let i =0; i < type.length; i++){
            if(type[i].classList.contains("active")){
                type_click = true;
                data.types.forEach(el => {
                    if(el.type == type[i].children[0].textContent){
                        type_id = el.id; 
                    }
                })
                break;
            }
        }
        if(order_click){
            if(type_click){
                filter = true; 
                id_filter = type_id;
            } else{
                filter = false;
                id_filter = order_id;
            }
        }else {
            filter = false;
            id_filter = data.order_types[0].id;
        }
        create_element(id_filter, data, filter, menu, selected_order);
    }
});
async function getData(url){
    let data = await fetch(url);
    return data.json()
}
window.onload = async function(){
    data = await getData(food_url);
    id_filter = data.order_types[0].id;
    create_order_type(data, header, id_filter, filter, menu, selected_order); 
};
