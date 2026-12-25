let menu = [
["Truffle Parmesan Fries","Starters",750,"Crispy fries, parmesan and truffle aroma","photo-1573080496219-bb080dd4f877"],
["Crispy Dynamite Prawns","Starters",1450,"Golden prawns tossed in a creamy, spicy glaze","photo-1565680018434-b513d5e5fd47"],
["Velora Garden Salad","Starters",850,"Seasonal greens, citrus dressing and toasted seeds","photo-1512621776951-a57141f2eefd"],
["Smoked Chicken Bites","Starters",990,"Smoky chicken, house seasoning and herb dip","photo-1604908176997-125f25cc6f3d"],
["Loaded Nachos","Starters",1100,"Corn chips, cheese, salsa and jalapeños","photo-1513456852971-30c0b8199d4d"],
["Creamy Mushroom Soup","Starters",690,"Slow-cooked mushrooms and silky cream","photo-1547592166-23ac45744acd"],
["Classic Beef Sliders","Starters",1250,"Three mini beef sliders with house sauce","photo-1568901346375-23c9450c58cd"],
["Garlic Bread","Starters",550,"Toasted bread, roasted garlic and parsley","photo-1619531040576-f9416740661a"],
["Black Label Burger","Burgers",1650,"Beef patty, aged cheddar, onion jam and brioche","photo-1568901346375-23c9450c58cd"],
["Crispy Chicken Burger","Burgers",1390,"Crispy chicken, slaw and signature sauce","photo-1606755962773-d324e0a13086"],
["Smoky BBQ Burger","Burgers",1590,"Grilled beef, smoked BBQ glaze and cheddar","photo-1553979459-d2229ba7433a"],
["Double Stack Burger","Burgers",1990,"Two beef patties, cheese and pickles","photo-1550547660-d9450f859349"],
["Mushroom Swiss Burger","Burgers",1690,"Beef, sautéed mushrooms and Swiss cheese","photo-1571091718767-18b5b1457add"],
["Spicy Zinger Burger","Burgers",1290,"Crunchy chicken, spicy mayo and lettuce","photo-1606755962773-d324e0a13086"],
["Classic Margherita","Pizza",1390,"Tomato, mozzarella and fresh basil","photo-1579751626657-72bc17010498"],
["Smoked Chicken Pizza","Pizza",1790,"Smoked chicken, peppers and mozzarella","photo-1571407970349-bc81e7e96d47"],
["Pepperoni Deluxe","Pizza",1890,"Pepperoni, mozzarella and rich tomato sauce","photo-1628840042765-356cda07504e"],
["Four Cheese Pizza","Pizza",1990,"A blend of four rich, creamy cheeses","photo-1579751626657-72bc17010498"],
["Garden Harvest Pizza","Pizza",1590,"Mushrooms, olives, peppers and fresh greens","photo-1513104890138-7c749659a591"],
["Peri Peri Chicken Pizza","Pizza",1790,"Peri peri chicken, onions and peppers","photo-1571407970349-bc81e7e96d47"],
["Velvet Truffle Pasta","Pasta",1850,"Creamy sauce, mushrooms and truffle notes","photo-1551183053-bf91a1d81141"],
["Alfredo Chicken Pasta","Pasta",1590,"Tender chicken in a parmesan cream sauce","photo-1473093295043-cdd812d0e601"],
["Spicy Arrabbiata","Pasta",1390,"Tomato, garlic, chilli and fresh herbs","photo-1473093295043-cdd812d0e601"],
["Creamy Pesto Penne","Pasta",1490,"Basil pesto, cream and parmesan","photo-1551183053-bf91a1d81141"],
["Beef Lasagna","Pasta",1790,"Layers of pasta, slow-cooked beef and cheese","photo-1574894709920-11b28e7367e3"],
["Seafood Linguine","Pasta",2190,"Linguine with seafood and garlic butter","photo-1551183053-bf91a1d81141"],
["The Ember Plate","Main Course",2450,"Chef-style grilled chicken with seasonal sides","photo-1547592180-85f173990554"],
["Grilled Ribeye Steak","Main Course",3890,"Grilled steak, pepper sauce and vegetables","photo-1600891964599-f61ba0e24092"],
["Herb Roast Chicken","Main Course",1990,"Herb-marinated roast chicken and potatoes","photo-1532550907401-a500c9a57435"],
["Creamy Tuscan Chicken","Main Course",2150,"Chicken in a creamy sun-dried tomato sauce","photo-1532550907401-a500c9a57435"],
["Lemon Butter Fish","Main Course",2290,"Pan-seared fish with lemon butter","photo-1519708227418-c8fd9a32b7a2"],
["Grilled Chicken Platter","Main Course",1890,"Grilled chicken, rice and house dip","photo-1532550907401-a500c9a57435"],
["Beef Pepper Steak","Main Course",2590,"Tender beef with cracked pepper sauce","photo-1600891964599-f61ba0e24092"],
["Chicken Manchurian","Chinese",1390,"Crispy chicken in a tangy chilli sauce","photo-1603133872878-684f208fb84b"],
["Chicken Chow Mein","Chinese",1190,"Stir-fried noodles, chicken and vegetables","photo-1585032226651-759b368d7246"],
["Beef Chilli Dry","Chinese",1690,"Wok-tossed beef, chillies and peppers","photo-1604908176997-125f25cc6f3d"],
["Egg Fried Rice","Chinese",850,"Fragrant rice, egg and spring onion","photo-1512058564366-18510be2db19"],
["Chicken Fried Rice","Chinese",1090,"Wok-fried rice with chicken and vegetables","photo-1603133872878-684f208fb84b"],
["Vegetable Manchurian","Chinese",990,"Crisp vegetable bites in a savoury sauce","photo-1512058564366-18510be2db19"],
["Molten Chocolate Cake","Desserts",890,"Warm chocolate cake with a soft centre","photo-1606313564200-e75d5e30476c"],
["New York Cheesecake","Desserts",790,"Classic baked cheesecake","photo-1533134242443-d4fd215305ad"],
["Lotus Biscoff Jar","Desserts",750,"Creamy dessert layered with Biscoff crumbs","photo-1488477181946-6428a0291777"],
["Classic Tiramisu","Desserts",850,"Coffee-soaked layers and mascarpone cream","photo-1571877227200-a0d98ea607e9"],
["Vanilla Bean Panna Cotta","Desserts",690,"Silky vanilla cream with berry compote","photo-1488477181946-6428a0291777"],
["Brownie Sundae","Desserts",850,"Warm brownie, vanilla ice cream and sauce","photo-1563805042-7684c019e1cb"],
["Velora Lemonade","Beverages",390,"Fresh lemon, mint and a little sparkle","photo-1513558161293-cdaf765edfd4"],
["Iced Spanish Latte","Beverages",590,"Espresso, milk and a hint of sweetness","photo-1461023058943-07fcbe16d735"],
["Classic Cappuccino","Beverages",490,"Espresso with steamed milk foam","photo-1534778101976-62847782c213"],
["Fresh Orange Juice","Beverages",450,"Freshly squeezed seasonal oranges","photo-1600271886742-f049cd451bba"],
["Mint Margarita","Beverages",450,"Mint, lime and chilled refreshment","photo-1513558161293-cdaf765edfd4"],
["Peach Iced Tea","Beverages",420,"Brewed tea with peach and citrus","photo-1556679343-c7306c1976bc"],
["Mineral Water","Beverages",180,"Chilled bottled water","photo-1548839140-29a749e1cf4d"],
["Solo Dinner Combo","Combos",2190,"Burger, fries and a refreshing drink","photo-1568901346375-23c9450c58cd"],
["Friends Feast","Combos",4990,"Two pizzas, starters and four drinks","photo-1513104890138-7c749659a591"],
["Family Table","Combos",6490,"A generous selection for the whole table","photo-1547592180-85f173990554"],
["Pasta Pair","Combos",2990,"Two signature pastas and two drinks","photo-1551183053-bf91a1d81141"]
];
let orderingEnabled=false, menuFromApi=false;
const categories=["All","Starters","Burgers","Pizza","Pasta","Main Course","Chinese","Desserts","Beverages","Combos"];
const money=n=>"PKR "+n.toLocaleString("en-PK");
const grid=document.getElementById("menuGrid"), filters=document.getElementById("filters"), search=document.getElementById("searchInput");
let active="All", cart=[];
function photo(id){return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;}
function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter-btn ${c===active?"active":""}" data-cat="${c}">${c}</button>`).join("");}
function renderMenu(){const q=search.value.trim().toLowerCase();const shown=menu.map((d,i)=>({...{name:d[0],cat:d[1],price:d[2],desc:d[3],img:d[4],id:i,dbId:d[5],available:d[6]!==false}})).filter(d=>(active==="All"||d.cat===active)&&`${d.name} ${d.cat} ${d.desc}`.toLowerCase().includes(q));grid.innerHTML=shown.length?shown.map(d=>`<article class="dish"><div class="dish-image"><img loading="lazy" src="${photo(d.img)}" alt="${d.name}"><span class="dish-category">${d.cat}</span></div><div class="dish-info"><div class="dish-top"><h3>${d.name}</h3><span class="dish-price">${money(d.price)}</span></div><p>${d.desc}</p><button class="add-btn" data-add="${d.id}" ${d.available?"":"disabled"}>+ Add to bag</button></div></article>`).join(""):`<p>No dishes found. Try another search.</p>`;}
function updateCart(){const count=cart.reduce((s,x)=>s+x.qty,0),sum=cart.reduce((s,x)=>s+x.qty*menu[x.id][2],0);document.getElementById("cartCount").textContent=count;document.getElementById("cartHeadingCount").textContent=`(${count})`;document.getElementById("subtotal").textContent=money(sum);document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div><strong>${menu[x.id][0]}</strong><small>${money(menu[x.id][2])} each</small></div><div class="qty"><button data-minus="${x.id}" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-plus="${x.id}" aria-label="Increase quantity">+</button></div></div>`).join(""):`<p class="empty-cart">Your bag is waiting for something delicious.</p>`;}
function setCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("cartBackdrop").classList.toggle("open",open);document.getElementById("cartDrawer").setAttribute("aria-hidden",String(!open));}
filters.addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;active=b.dataset.cat;renderFilters();renderMenu();});
search.addEventListener("input",renderMenu);
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);if(!menu[id]?.[5]){alert("Live menu connection is unavailable. Please try again shortly.");return;}const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({id,qty:1});updateCart();});
document.getElementById("cartItems").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){cart.find(x=>x.id===Number(plus.dataset.plus)).qty++;}if(minus){const x=cart.find(x=>x.id===Number(minus.dataset.minus));x.qty--;if(x.qty<=0)cart=cart.filter(y=>y!==x);}updateCart();});
document.getElementById("openCart").onclick=()=>setCart(true);document.getElementById("closeCart").onclick=()=>setCart(false);document.getElementById("cartBackdrop").onclick=()=>setCart(false);
const checkoutDialog=document.getElementById("checkoutDialog");
document.getElementById("checkoutButton").onclick=()=>{if(!cart.length)return;if(!menuFromApi){alert("Live menu is not available right now. Please refresh and try again.");return;}checkoutDialog.showModal();};
document.getElementById("closeCheckout").onclick=()=>checkoutDialog.close();
document.getElementById("checkoutForm").addEventListener("submit",async e=>{e.preventDefault();const status=document.getElementById("checkoutStatus"),button=e.currentTarget.querySelector('button[type="submit"]');if(!orderingEnabled){status.textContent="Online ordering is not active yet. VELORA must verify its menu and prices before accepting orders.";return;}if(!cart.length)return;button.disabled=true;status.textContent="Sending your order to VELORA…";const form=new FormData(e.currentTarget);try{const response=await fetch("/api/velora/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({customerName:form.get("name"),customerPhone:form.get("phone"),orderType:form.get("orderType"),notes:form.get("notes"),items:cart.map(x=>({menuItemId:menu[x.id][5],quantity:x.qty}))})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Order could not be sent.");status.textContent="Order #"+data.order.orderNumber+" received. The VELORA team will confirm it shortly.";cart=[];updateCart();e.currentTarget.reset();setTimeout(()=>checkoutDialog.close(),2200);}catch(error){status.textContent=error.message;}finally{button.disabled=false;}});
document.getElementById("reservationForm").addEventListener("submit",async e=>{e.preventDefault();const status=document.getElementById("reservationStatus"),button=e.currentTarget.querySelector('button[type="submit"]'),form=new FormData(e.currentTarget);button.disabled=true;status.textContent="Sending your reservation request…";const time=String(form.get("time"));const match=time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);let time24="19:00";if(match){let hour=Number(match[1])%12;if(match[3].toUpperCase()==="PM")hour+=12;time24=String(hour).padStart(2,"0")+":"+match[2];}try{const response=await fetch("/api/velora/reservations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({guestName:form.get("name"),guestPhone:form.get("phone"),partySize:parseInt(String(form.get("guests")),10),startsAt:new Date(String(form.get("date"))+"T"+time24+":00").toISOString(),notes:form.get("message")})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Reservation request could not be sent.");status.textContent="Request received. The VELORA team will confirm availability with you.";e.currentTarget.reset();}catch(error){status.textContent=error.message;}finally{button.disabled=false;}});
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const date=document.querySelector('input[name="date"]');date.min=new Date().toISOString().slice(0,10);
renderFilters();renderMenu();updateCart();
async function loadLiveMenu(){try{const response=await fetch("/api/velora/menu",{cache:"no-store"});if(!response.ok)throw new Error("Menu service unavailable");const data=await response.json();if(!Array.isArray(data.items)||!data.items.length)throw new Error("No published menu items");const localMenu=menu;menu=data.items.map(item=>{const match=localMenu.find(x=>x[0].toLowerCase()===item.name.toLowerCase());return [item.name,item.category,Number(item.price),item.description||"",match?.[4]||"photo-1547592180-85f173990554",item.id,item.available===true];});orderingEnabled=data.orderingEnabled===true;menuFromApi=true;renderFilters();renderMenu();updateCart();document.querySelector(".menu-note").textContent="Live menu synced from Restaurant OS. Prices are supplied by VELORA management.";document.getElementById("checkoutAvailability").textContent=orderingEnabled?"Online ordering is available. Payment is collected by the restaurant.":"Online ordering is being prepared while VELORA verifies its menu and prices.";}catch(error){menuFromApi=false;orderingEnabled=false;document.getElementById("checkoutAvailability").textContent="Live menu connection is temporarily unavailable. Displayed menu data may be illustrative.";}}
loadLiveMenu();
