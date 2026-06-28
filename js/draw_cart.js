import {order_price, type_price, element_price} from "./price.js";
import {selected_order_number} from "./draw_order.js";
function create_cart(open, bd, selected_order, data){
    if(open){
        let cart=document.createElement("div"); 
        cart.className="cart";
        bd.appendChild(cart); 
        create_container(cart, selected_order, data); 
    }else{
        document.getElementsByClassName("cart")[0]?.remove();
    }
}
function create_container(cart, selected_order, data){
    if(selected_order.length == 0){
        no_selected_order();
    }
    else {
        let container=document.createElement("div"); 
        container.className="container"; 
        let toto = document.createElement("div"); 
        toto.className="toto"; 
        toto.id = "toto";
        container.appendChild(toto);  
        cart.appendChild(container);
        document.getElementById("toto").textContent = `${order_price(selected_order)}$`;
        create_box(container, selected_order, data);
    }   
}
function no_selected_order(){
    document.querySelector(".cart .container")?.remove();  
    let cart = document.getElementsByClassName("cart")[0]; 
    let content=document.createElement("div"); 
    content.className="con"; 
    let h1=document.createElement("h1"); 
    let text = document.createTextNode("No Selected Order!"); 
    h1.appendChild(text); 
    content.appendChild(h1); 
    let i=document.createElement("i"); 
    i.classList.add("fa-solid","fa-face-frown");
    content.appendChild(i);
    cart.appendChild(content); 
}
function create_box(container, selected_order, data){
    let id_order_type = []; 
    for(let i = 0; i < selected_order.length; i++){
        if(!id_order_type.includes(selected_order[i].order_type_id)){
            id_order_type.push(selected_order[i].order_type_id); 
        }
    }
    for(let i = 0; i < id_order_type.length; i++){
        let d = selected_order.filter(el => el.order_type_id == id_order_type[i]); 
        let order_name;
        for(let j = 0; j < data.order_types.length; j++){
            if(data.order_types[j].id == id_order_type[i]){
                order_name = data.order_types[j].order_type; 
                break; 
            }
        }
        let box=document.createElement("div"); 
        box.className="box"; 
        let title=create_title(order_name, id_order_type[i], selected_order);
        box.appendChild(title);
        d.forEach(el => {
            let content = create_content(el, selected_order); 
            box.appendChild(content); 
        })
        container.appendChild(box);
    }  
}
function create_title(order_name, id_order_type, selected_order){
    let title=document.createElement("div");
    title.className = "title";
    let div = document.createElement("div"); 
    div.appendChild(document.createTextNode(order_name)); 
    title.appendChild(div);
    let pri = document.createElement("div"); 
    let total_price = type_price(id_order_type, selected_order); 
    pri.appendChild(document.createTextNode(`${total_price}$`)); 
    title.appendChild(pri);
    return title; 
}
function create_content(el, selected_order){
    let content=document.createElement("div"); 
    content.className="content"; 
    let div = element_name_price(el.name, el.total_price); 
    content.appendChild(div);
    let countity=countity_price(el, selected_order);
    content.appendChild(countity); 
    return content;
}
function element_name_price(name, total_price){
    let div=document.createElement("div"); 
    let p=document.createElement("p"); 
    let txt_name=document.createTextNode(name); 
    p.appendChild(txt_name); 
    div.appendChild(p); 
    let price=document.createElement("p"); 
    let txt_price=document.createTextNode(`${total_price}$`); 
    price.appendChild(txt_price); 
    div.appendChild(price);
    return div;
}
function countity_price(el, selected_order){
    let countity=document.createElement("div"); 
    countity.className="countity"; 
    let min = document.createElement("div"); 
    min.addEventListener("click", function() {
        min_func(el, this, selected_order);
    }); 
    let p_min = document.createElement("p"); 
    p_min.appendChild(document.createTextNode("-"));
    min.appendChild(p_min); 
    countity.appendChild(min); 
    let count = document.createElement("div"); 
    count.appendChild(document.createTextNode(`${el.count}`));
    countity.appendChild(count); 
    let add=document.createElement("div"); 
    add.addEventListener("click", function(){
        add_func(el, this, selected_order); 
    })
    let p_add = document.createElement("p"); 
    p_add.appendChild(document.createTextNode("+")); 
    add.appendChild(p_add); 
    countity.appendChild(add); 
    return countity;
}
function min_func(el, eve, selected_order){
    let count = eve.nextSibling;
    let num = parseInt(count.textContent) - 1; 
    el.count = num;
    let some = element_price(num, parseFloat(el.price));
    el.total_price = some;
    let total_some = type_price(el.order_type_id, selected_order);
    count.parentNode.parentNode.parentNode.children[0].children[1].textContent=`${total_some}$`;
    document.getElementById("toto").textContent = `${order_price(selected_order)}$`;
    if(num == 0) {
        for(let i = 0; i < selected_order.length; i++){
            if(el.id == selected_order[i].id){
                selected_order.splice(i, 1); 
                break; 
            }
        }
        selected_order_number(selected_order);
        if(selected_order.length == 0){
            selected_order_number(selected_order);
            no_selected_order(); 
        } else {
            let n = 0; 
            selected_order.forEach(element => {
                if(element.order_type == el.order_type) n++; 
            })
            if(n == 0) count.parentNode.parentNode.parentNode.remove();
            else eve.parentNode.parentNode.remove();
        }
    } else {
        count.textContent = num;
        let new_price = count.parentNode.previousSibling.children[1]; 
        new_price.textContent = `${some}$`;
    }
}
function add_func(el, eve, selected_order){
    let count = eve.previousSibling; 
    let num = parseInt(count.textContent)+1; 
    count.textContent = num;
    el.count = num; 
    let new_price = count.parentNode.previousSibling.children[1]; 
    let some = element_price(num, parseFloat(el.price));
    el.total_price = some; 
    new_price.textContent = `${some}$`;
    let total_some = type_price(el.order_type_id, selected_order);
    count.parentNode.parentNode.parentNode.children[0].children[1].textContent=`${total_some}$`;
    document.getElementById("toto").textContent = `${order_price(selected_order)}$`;
}
export default create_cart;