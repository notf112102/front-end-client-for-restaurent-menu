const table_url = "http://localhost:3000/table"; 
const food_url = "http://localhost:3000/food"; 
const send_order_url = "http://localhost:3000/add_order"; 
let header = document.getElementsByTagName("header")[0];
let menu=document.getElementsByClassName("menu")[0]; 
let icon = document.getElementsByClassName("icon")[0];
let bd = document.body;  
let open = false, filter = false, id_filter; 
let date = new Date();
let selected_order = [], data, table_info, table_number; 
// start cart
icon.addEventListener("click", function(){
    this.classList.toggle("active");
    if(!open) { 
        let cart=document.createElement("div"); 
        cart.className="cart";
        bd.appendChild(cart); 
        if(selected_order.length == 0){
            empty_selected();
        }
        else {
            let container=document.createElement("div"); 
            container.className="container"; 
            let toto = document.createElement("div"); 
            toto.className="toto"; 
            toto.id = "toto";
            container.appendChild(toto);  
            cart.appendChild(container);
            calc_total();
            let food=[], desert=[], drink=[];
            for(let i = 0; i < selected_order.length; i++){
                if(selected_order[i].order_type == "drinks") drink.push(selected_order[i]);
                else if(selected_order[i].order_type == "foods") food.push(selected_order[i]); 
                else desert.push(selected_order[i]); 
            }
            if(drink.length != 0) create_selected_order("Drinks", container, drink);
            if(food.length != 0) create_selected_order("Foods", container, food);
            if(desert.length != 0) create_selected_order("Desert", container, desert);
            let btn_apply = document.createElement("div"); 
            btn_apply.className="btn_apply"; 
            btn_apply.appendChild(document.createTextNode("Apply")); 
            btn_apply.addEventListener("click", () => {
                apply_order(); 
            })
            cart.appendChild(btn_apply);
        }
        open = true; 
    } else{
        document.getElementsByClassName("cart")[0]?.remove();
        open=false;
        draw(id_filter, data, filter);
    }
});
// start apply order
function apply_order(){
    let cart = document.getElementsByClassName("cart")[0]; 
    let apply_content = document.createElement("div"); 
    apply_content.className = "apply_content"; 
    let app = document.createElement("div"); 
    app.className = "app"; 
    let i = document.createElement("i"); 
    i.classList.add("fa-solid", "fa-xmark"); 
    i.addEventListener("click", () => {
        document.getElementsByClassName("apply_content")[0].remove(); 
    })
    app.appendChild(i); 
    let tab_num = document.createElement("input"); 
    tab_num.type = "text"; 
    tab_num.id = "tab_num"; 
    tab_num.placeholder = "Table Number"; 
    app.appendChild(tab_num); 
    let tab_key = document.createElement("input"); 
    tab_key.type = "text"; 
    tab_key.id = "tab_key"; 
    tab_key.placeholder = "Table Key";
    app.appendChild(tab_key); 
    let done_btn = document.createElement("div"); 
    done_btn.className="done_btn"; 
    done_btn.appendChild(document.createTextNode("Done")); 
    done_btn.addEventListener("click", () => {
        let find = order_succss_check(); 
        order_succss_msg(find);
        add_table_order(find); 
    })
    app.appendChild(done_btn); 
    apply_content.appendChild(app); 
    cart.appendChild(apply_content); 
}
// start add_table_order
function add_table_order(find){
    if(find){
        selected_order = selected_order.map(element => {
            let obj = {}; 
            obj.id = element.id; 
            obj.count = element.count; 
            obj.name = element.name; 
            obj.price = element.price; 
            obj.type = element.type; 
            obj.order_type = element.order_type; 
            obj.total_price = element.total_price; 
            obj.table_number = table_number; 
            obj.houre = date.getHours(); 
            obj.minute = date.getMinutes(); 
            obj.seconde = date.getSeconds(); 
            obj.day = date.getDate(); 
            obj.month = date.getMonth()+1; 
            obj.year = date.getFullYear(); 
            return obj; 
        })
        send_order(); 
    }
}
// start send order to the server
function send_order(){
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    const raw = JSON.stringify(selected_order);
    const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
    };
    fetch(send_order_url, requestOptions)
    .then((response) => response.text())
    .then((result) => console.log(result))
    .catch((error) => console.error(error));
}
// end send order to the server
// end add_table_order
// start order_succss_check
function order_succss_check(){
    let find = false; 
    let tab_num = document.getElementById("tab_num").value;
    let tab_key = document.getElementById("tab_key").value;
    table_info.forEach(element => {
        if(tab_num == element.number && tab_key == element.key){
            find = true; 
            table_number = tab_num; 
        }
    })
    return find; 
}
// end order_succss_check
// start order_succss
function order_succss_msg(find){
    let order_msg = document.createElement("div"); 
    order_msg.className = "order-msg"; 
    let msg = document.createElement("div");
    msg.className="msg";  
    let h1 = document.createElement("h1"); 
    let i = document.createElement("i");
    if(find){
        h1.appendChild(document.createTextNode("Order Completed Successfully!"));
        i.classList.add("fa-solid","fa-face-grin-beam");  
    } else {
        h1.appendChild(document.createTextNode("Incorrect table number Or key")); 
        i.classList.add("fa-solid","fa-face-frown-open"); 
    }
    msg.appendChild(h1);
    msg.appendChild(i); 
    order_msg.appendChild(msg); 
    bd.appendChild(order_msg);
    if(find){
        window.setTimeout(() => {
            window.location.reload(); 
        }, 2000); 
    } else {
        window.setTimeout(() => {
            document.getElementsByClassName("order-msg")[0].remove(); 
        }, 2000); 
    }
}
// end order_succss
// end apply order
function calc_total(){
    let some = 0; 
    selected_order.forEach(element => {
        some+= element.total_price; 
    })
    document.getElementById("toto").textContent = `${some}$`; 
}
function empty_selected(){
    document.querySelector(".cart .container")?.remove();
    document.getElementsByClassName("btn_apply")[0]?.remove();  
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
function create_selected_order(str, container, d){
    let box=document.createElement("div"); 
    box.className="box"; 
    let title=document.createElement("div");
    title.className = "title";
    let div = document.createElement("div"); 
    div.appendChild(document.createTextNode(str)); 
    title.appendChild(div); 
    let pri = document.createElement("div"); 
    pri.appendChild(document.createTextNode(`${order_type_price(d[0])}$`)); 
    title.appendChild(pri);
    box.appendChild(title); 
    d.forEach(el => {
        let content=document.createElement("div"); 
        content.className="content"; 
        let div=document.createElement("div"); 
        let p=document.createElement("p"); 
        let txt_name=document.createTextNode(el.name); 
        p.appendChild(txt_name); 
        div.appendChild(p); 
        let price=document.createElement("p"); 
        let txt_price=document.createTextNode(`${el.total_price}$`); 
        price.appendChild(txt_price); 
        div.appendChild(price); 
        content.appendChild(div);
        let countity=document.createElement("div"); 
        countity.className="countity"; 
        let min = document.createElement("div"); 
        min.addEventListener("click", function() {
            min_func(el, this)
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
            add_func(el, this); 
        })
        let p_add = document.createElement("p"); 
        p_add.appendChild(document.createTextNode("+")); 
        add.appendChild(p_add); 
        countity.appendChild(add); 
        content.appendChild(countity); 
        box.appendChild(content); 
    })
    container.appendChild(box);
}
function min_func(el, eve){
    let count = eve.nextSibling;
    let num = parseInt(count.textContent) - 1; 
    el.count = num;
    let some = num * parseFloat(el.price);
    el.total_price = some;
    let total_some = order_type_price(el);
    count.parentNode.parentNode.parentNode.children[0].children[1].textContent=`${total_some}$`;
    calc_total(); 
    if(num == 0) {
        for(let i = 0; i < selected_order.length; i++){
            if(el.id == selected_order[i].id){
                selected_order.splice(i, 1); 
                break; 
            }
        } 
        if(selected_order.length == 0){
            empty_selected(); 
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
function order_type_price(el){
    let some = 0; 
    selected_order.forEach(element => {
        if(element.order_type == el.order_type) some += element.total_price; 
    })
    return some; 
}
function add_func(el, eve){
    let count = eve.previousSibling; 
    let num = parseInt(count.textContent)+1; 
    count.textContent = num;
    el.count = num; 
    let new_price = count.parentNode.previousSibling.children[1]; 
    let some = num * parseFloat(el.price);
    el.total_price = some; 
    new_price.textContent = `${some}$`;
    let total_some = order_type_price(el);
    count.parentNode.parentNode.parentNode.children[0].children[1].textContent=`${total_some}$`; 
    calc_total(); 
}
// end cart
// start fetch data
async function getData(url){
    let data = await fetching(url);
    return data
}
async function fetching(url){
    let data; 
    await fetch(url)
    .then(response => response.json())
    .then(json => data = json); 
    return data; 
}
window.onload = async function(){
    data = await getData(food_url);
    table_info = await getData(table_url); 
    start(data); 
};
// end fetch data 
// start draw order type in the header
function start(data){
    let content = document.createElement("div"); 
    content.className="content"; 
    data.order_types.forEach(el => {
        let box = document.createElement("div"); 
        box.className="box"; 
        box.addEventListener("click", function(){
            let content=document.getElementsByClassName("content")[0].children; 
            for(let i = 0; i < content.length; i++){
                content[i].classList.remove("active"); 
            }
            this.classList.add("active"); 
        })
        box.addEventListener("click", () => {
            removeContent();
            id_filter = el.id;  
            type(id_filter, data); 
            filter = false;
            draw(id_filter, data, filter); 
        })
        let h3 = document.createElement("h3");
        let text = document.createTextNode(el.order_type);
        h3.appendChild(text);
        box.appendChild(h3);  
        content.appendChild(box); 
    })
    header.appendChild(content);
}
// end draw order type in the header
function removeContent(){
    document.querySelector(".menu .content")?.remove(); 
}
// start draw type
function type(id, data){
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
                draw(id_filter, data, filter);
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
// end draw type
function draw(id, data, filter){
    document.querySelector(".menu .container")?.remove(); 
    let container=document.createElement("div"); 
    container.className="container";  
    if(filter){
        data.name.forEach(el => {
            if(id == el.type_id){
                box_name(el, container); 
            }
        })
    }
    else{
        data.name.forEach(el => {
            if(id == el.order_type_id){
                box_name(el, container); 
            }
        }) 
    }
    menu.appendChild(container); 
}
function box_name(el, container){
    let box=document.createElement("div");
    box.addEventListener("click", function(){
        if(selected_order.length == 0) {
            let obj = selected_order_obj(el); 
            selected_order.push(obj);
            this.classList.add("active"); 
        } 
        else{
            let res = find_selected_order(el)
            if(res.find){
                this.classList.remove("active"); 
                selected_order.splice(res.index, 1); 
            }
            else {
                this.classList.add("active"); 
                let obj = selected_order_obj(el); 
                selected_order.push(obj); 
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
    let res=find_selected_order(el); 
    if(res.find) box.classList.add("active"); 
    container.appendChild(box); 
}
// start create object selected order
function selected_order_obj(el){
    let obj = {}; 
    obj.id = el.id; 
    obj.name = el.name;
    data.order_types.forEach(element => {
        if(el.order_type_id == element.id) obj.order_type = element.order_type; 
    })
    data.types.forEach(element => {
        if(el.type_id == element.id) obj.type = element.type; 
    })
    obj.price = el.price; 
    obj.total_price = el.price; 
    obj.count = 1; 
    return obj; 
}
// end create object selected order
// start find selected order
function find_selected_order(el){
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
// end find selected order