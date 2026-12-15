// AI-assisted (ChatGPT), checked by me. Corrected freelancer cart code.
"use strict";
const cart=[];
function addToCart(product){
  const existing=cart.find(item=>item.id===product.id);
  if(existing){existing.qty+=1;}else{cart.push({id:product.id,name:product.name,price:product.price,qty:1});}
  renderCart();
}
function removeFromCart(id){
  const index=cart.findIndex(item=>item.id===id);
  if(index!==-1){cart.splice(index,1);}
  renderCart();
}
function decreaseCartQuantity(id){
  const index=cart.findIndex(item=>item.id===id);
  if(index!==-1){
    if(cart[index].qty>1){cart[index].qty-=1;}else{cart.splice(index,1);}
  }
  renderCart();
}
function getCartTotal(){
  let total=0;
  for(let i=0;i<cart.length;i++){total+=cart[i].price*cart[i].qty;}
  return total;
}
function renderCart(){
  const itemCount=cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cart-count").textContent=itemCount;
  const formattedTotal="₹"+getCartTotal().toFixed(2);
  document.getElementById("cart-total").textContent=formattedTotal;
  document.getElementById("cart-section-total").textContent=formattedTotal;
  const cartItems=document.getElementById("cart-items");
  const cartEmpty=document.getElementById("cart-empty");
  cartItems.replaceChildren();
  cartEmpty.hidden=cart.length>0;
  cart.forEach(item=>{
    const row=document.createElement("li");
    row.className="cart-item";
    const name=document.createElement("span");
    name.className="cart-product-name";
    name.textContent=item.name;
    const lineTotal=document.createElement("span");
    lineTotal.className="cart-line-total";
    lineTotal.textContent="₹"+(item.price*item.qty).toFixed(2);
    const controls=document.createElement("div");
    controls.className="cart-quantity";
    const decrease=document.createElement("button");
    decrease.type="button";
    decrease.textContent="-";
    decrease.setAttribute("aria-label",`Decrease quantity of ${item.name}`);
    decrease.addEventListener("click",()=>decreaseCartQuantity(item.id));
    const quantity=document.createElement("span");
    quantity.textContent=item.qty;
    quantity.setAttribute("aria-label",`Quantity: ${item.qty}`);
    const increase=document.createElement("button");
    increase.type="button";
    increase.textContent="+";
    increase.setAttribute("aria-label",`Increase quantity of ${item.name}`);
    increase.addEventListener("click",()=>addToCart(item));
    controls.append(decrease,quantity,increase);
    row.append(name,controls,lineTotal);
    cartItems.appendChild(row);
  });
}
window.addToCart=addToCart;window.removeFromCart=removeFromCart;window.getCartTotal=getCartTotal;window.renderCart=renderCart;
renderCart();