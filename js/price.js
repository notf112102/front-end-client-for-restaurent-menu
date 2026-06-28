function order_price(arr){
    let some = 0; 
    arr.forEach(element => {
        some+= parseFloat(element.total_price); 
    })
    return some;
}
function type_price(order_type_id, selected_order){
    let some = 0;
    selected_order.forEach(element => {
        if(element.order_type_id == order_type_id){
            some+= parseFloat(element.total_price); 
        }
    })
    return some;
}
function element_price(countity, price){
    return countity * price; 
}
export {order_price, type_price, element_price};