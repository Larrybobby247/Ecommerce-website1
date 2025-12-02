all_products = document.getElementById("all-products");
product_list = document.getElementById("product-lists");
deal_img = document.querySelectorAll(".deal-img");
cart_icon = document.getElementById("cart-btn");
cart_icon_md = document.getElementById('cart-btn-md');
cart = document.getElementById("cart");
cartContainer = document.getElementById("cart_container");
close_cart = document.getElementById("close-cart");
checkout = document.getElementById('checkout');
checkoutBtn = document.getElementById('checkout-btn');
body = document.querySelector('body');

all_products.addEventListener("mouseover", (e) => {
  product_list.style.visibility = "visible";

  if(body.style.width <= '920px'){
    product_list.style.visibility = "hidden";
  }

  e.preventDefault();
});

all_products.addEventListener("mouseout", (e) => {
  product_list.style.visibility = "hidden";


  e.preventDefault();
});

deal_img.forEach((deal_img) => {
  deal_img.addEventListener("mouseover", () => {
    deal_img.lastElementChild.style.opacity = "1";
  });
});

deal_img.forEach((deal_img) => {
  deal_img.addEventListener("mouseout", () => {
    deal_img.lastElementChild.style.opacity = "0";
  });
});

// open the cart
cart_icon.addEventListener("click", () => {
  cart.style.visibility = "visible";
  cartContainer.classList.add("right-cart");
});

// open the cart for medium screen
cart_icon_md.addEventListener("click", () => {
  cart.style.visibility = "visible";
  cartContainer.classList.add("right-cart");
});

// close the cart
cart.addEventListener("click", (event) => {
  if (!cartContainer.contains(event.target)) {
    cart.style.visibility = "hidden";
    cartContainer.classList.remove("right-cart");
  }
});

// close the cart type 2
close_cart.addEventListener("click", () => {
  cart.style.visibility = "hidden";
  cartContainer.classList.remove("right-cart");
});



// get item details
class Product {
  constructor(img, name, price) {
    this.img = img;
    this.name = name;
    this.price = price;
  }

  static getPriceTag() {
    return this.price.toFixed(2);
  }
}

// add item to cart
class AddToCart {
  addItemToCart(product) {
    const cart_boxes = document.getElementById("cart-boxes");

    const cart_box = document.createElement("div");
    cart_box.classList.add("cart-box");
    cart_box.innerHTML = `
                <div class="cart-img">
                    <img src="${product.img}" alt="" />
                </div>
                <div class="cart-details">
                    <div class="cart-names">
                        <p>
                            ${product.name}
                        </p>
                        <i class='delete-item'>x</i>
                    </div>
                    <div class="cart-quantity">
                        <input type="number" name="" id="quantity" value="1" min="1" max="50" />
                        <p class = "item-price">${product.price}</p>
                    </div>
                </div>
            `;

    cart_boxes.appendChild(cart_box);

    // update price
    AddToCart.updateTotal();
    
    // Increment count
    
    AddToCart.Increment()

  }

    //   Delete item
  deleteCartItem(target){
    if(target.className === 'delete-item'){
        target.parentNode.parentNode.parentNode.remove();
    }

    AddToCart.updateTotal();

    AddToCart.Increment();
  }

  // Update the total price
  static updateTotal(){

    const cart_boxes = document.getElementById("cart-boxes");
    const itemPrice = cart_boxes.getElementsByClassName('item-price');
    let sum = 0;

    for(let i = 0; i < itemPrice.length; i++) {
      // to remove the $ sign
      let price_modified = itemPrice[i].innerHTML.slice(1);
      // to remove the commas
      price_modified = price_modified.replace(/,/, '');
      price_modified = Number(price_modified);
      sum += price_modified
      
    }
    
    document.getElementById('subtotal').innerText = `$${sum}`;
  }

  static Increment(){
    const cart_boxes = document.getElementById("cart-boxes");
    let count = document.getElementById('count');
    let count_md = document.getElementById('count-md');

    const cartCount = cart_boxes.childElementCount;
    const cartCountMd = cart_boxes.childElementCount;

    count.innerHTML = cartCount;
    count_md.innerHTML = cartCountMd;

  }

  showAlert(message, className){
    const showAlert = document.querySelector('.show-alert');
    const alertStyle = document.querySelector('.show-alert div');
    
    showAlert.style.left = '40px';
    alertStyle.classList.add(className);
    alertStyle.innerHTML = message;

    // set timeout
    setTimeout(function() {
      showAlert.style.left = '-350px';
    }, 3000);
  }
}


// local storage

class Store {
  static getProduct() {
    let itemAdded;

    if(localStorage.getItem('itemAdded') === null){
      itemAdded = [];
    }else{
      itemAdded = JSON.parse(localStorage.getItem('itemAdded'));
    }

    return itemAdded;
  }

  static addProduct(product) {
    const itemAdded = Store.getProduct();
    
    itemAdded.push(product);

    localStorage.setItem('itemAdded',JSON.stringify(itemAdded));
  }

  static displayProduct() {
    const itemAdded = Store.getProduct();

    itemAdded.forEach(item => {
      const addToCart = new AddToCart();

      addToCart.addItemToCart(item);
    })
  }

  static removeProduct(img) {
    let itemAdded = Store.getProduct();


    itemAdded.forEach((item, index) => {
      if(item.img === img){
        itemAdded.splice(index, 1);
      }
      
    })

    localStorage.setItem('itemAdded', JSON.stringify(itemAdded));
  }
}

// Display product in the cart
document.addEventListener('DOMContentLoaded', Store.displayProduct);

// Event listener for cart icon
document.querySelectorAll(".deal-img i").forEach((item) => {
  item.addEventListener("click", (e) => {
    const img = item.parentNode.firstElementChild.src,
      name = item.parentNode.parentNode.children[2].innerHTML,
      price = item.parentNode.parentNode.children[3].lastElementChild.innerHTML;
    // Instantiate item object
    const product = new Product(img, name, price);

    // Instantiate add to cart object
    const addToCart = new AddToCart();

    // add item to the cart
    addToCart.addItemToCart(product);


    // add product to local storage
    Store.addProduct(product);

    // show Alert
    addToCart.showAlert('Item added successfully!', 'added');

    e.preventDefault();
  });
});

// delete item from the cart
document.getElementById('cart-boxes').addEventListener('click', (e) => {
  const addToCart = new AddToCart();
  addToCart.deleteCartItem(e.target);

  // Remove product from local storage
  Store.removeProduct(e.target.parentNode.parentNode.previousElementSibling.firstElementChild.src);

  // show Alert
  addToCart.showAlert('Item removed from cart', 'added');

    e.preventDefault();
})


// Website Responsiveness

const navLinks = document.querySelector('.nav-3');
const openNav = document.getElementById('open-nav');
const openCategories = document.getElementById('open-categories');
const productCatMd = document.querySelector('.product-cat');


// Open the navbar
openNav.addEventListener('click', (e) => {
  navLinks.classList.toggle('nav-opened');

  e.preventDefault();
});

// Open the categories section in the navbar
openCategories.addEventListener('click', (e) => {

  productCatMd.classList.toggle('categories-opened');

  e.preventDefault();
});

