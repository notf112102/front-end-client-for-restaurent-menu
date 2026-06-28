 function create_order_type(data, header, id_filter, filter, menu, selected_order){
    let content = document.createElement("div"); 
    content.className="content"; 
    data.order_types.forEach((el, index) => {
        let box = document.createElement("div"); 
        box.className="box"; 
        if(index == 0){
            box.classList.add("active");
        }
        box.addEventListener("click", function(){
            let content=document.getElementsByClassName("content")[0].children; 
            for(let i = 0; i < content.length; i++){
                content[i].classList.remove("active"); 
            }
            this.classList.add("active"); 
        })
        box.addEventListener("click", () => {
            document.querySelector(".menu .content")?.remove();
            id_filter = el.id;  
            filter = false;
            create_type(id_filter, data, menu, filter, id_filter, selected_order);
            create_element(id_filter, data, filter, menu, selected_order); 
        })
        let h3 = document.createElement("h3");
        let text = document.createTextNode(el.order_type);
        h3.appendChild(text);
        box.appendChild(h3);  
        content.appendChild(box);
    })
    create_type(id_filter, data, menu, filter, id_filter, selected_order);
    create_element(id_filter, data, filter, menu, selected_order);
    header.appendChild(content);
}
function create_type(id, data, menu,filter,id_filter,selected_order){
    let content = document.createElement("div"); 
    content.className="content";
    data.types.forEach(el => {
        if(id == el.order_type_id){
            let box = document.createElement("div"); 
            box.addEventListener("click", function(){
                let content=document.querySelector(".menu .content").children;
                for(let i = 0; i < content.length;i++){
                    content[i].classList.remove("active"); 
                }
                this.classList.add("active"); 
            });
            box.addEventListener("click", () => {
                filter = true; 
                id_filter = el.id; 
                create_element(id_filter, data, filter, menu, selected_order);
            });
            box.className="box"; 
            let h3 = document.createElement("h3"); 
            let text = document.createTextNode(el.type); 
            h3.appendChild(text); 
            box.appendChild(h3); 
            content.appendChild(box); 
        }
    })
    menu.appendChild(content); 
}
function create_element(id, data, filter, menu, selected_order){
    document.querySelector(".menu .container")?.remove(); 
    let container=document.createElement("div"); 
    container.className="container";  
    if(filter){
        data.name.forEach(el => {
            if(id == el.type_id){
                box_name(el, container, selected_order); 
            }
        })
    }
    else{
        data.name.forEach(el => {
            if(id == el.order_type_id){
                box_name(el, container, selected_order); 
            }
        }) 
    }
    menu.appendChild(container); 
}
function box_name(el, container, selected_order){
    let box=document.createElement("div");
    box.addEventListener("click", function(){
        if(selected_order.length == 0) {
            el.count = 1;
            el.total_price = el.price;
            selected_order.push(el);
            this.classList.add("active"); 
            selected_order_number(selected_order); 
        } 
        else{
            let res = find_selected_order(el, selected_order)
            if(res.find){
                this.classList.remove("active"); 
                selected_order.splice(res.index, 1); 
                selected_order_number(selected_order); 
            }
            else {
                this.classList.add("active");
                el.count = 1;
                el.total_price = el.price;
                selected_order.push(el); 
                selected_order_number(selected_order); 
            }
        }
    })
    box.className="box"; 
    let p=document.createElement("p"); 
    let text=document.createTextNode(el.name);
    p.appendChild(text); 
    box.appendChild(p); 
    let price=document.createElement("p"); 
    let price_text=document.createTextNode(`${el.price}$`); 
    price.appendChild(price_text); 
    box.appendChild(price);
    let res=find_selected_order(el, selected_order); 
    if(res.find) box.classList.add("active"); 
    container.appendChild(box); 
}
function selected_order_number(selected_order){
    let num = document.getElementsByClassName("cart-icon")[0].children[1];
    if(selected_order.length == 0) num.textContent = "";
    else num.textContent = selected_order.length; 
}
function find_selected_order(el, selected_order){
    let f = false, idx; 
    for(let i = 0; i < selected_order.length; i++){
        if(selected_order[i].name == el.name){
            f=true; 
            idx=i; 
            break; 
        }
    }
    return {find:f, index:idx}
}
export {create_order_type, create_element, selected_order_number}; 