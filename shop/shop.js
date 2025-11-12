const products = [
  {
    name: "Facial Cleanser",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-01.jpg",
    price: 29.00,
    oldPrice: 39.00,
    discount: true
  },
  {
    name: "Bio-shroom Serum",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-05.jpg",
    price: 29.00,
    discount: false
  },
  {
    name: "Eye Cream",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-03.jpg",
    price: 25.00,
    discount: true,
    oldPrice: 32.00
  },
  {
    name: "Bright Eyes Mask",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-02.jpg",
    price: 19.00,
    discount: false
  },
  {
    name: "Caffeine Cream",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-04.jpg",
    price: 22.00,
    discount: true,
    oldPrice: 29.00
  }
];

const container = document.getElementById("product-list");

products.forEach(product => {
  const col = document.createElement("div");
  col.className = "col card me-2 p-0 position-relative";

  col.innerHTML = `
    <div class="position-relative">
      ${product.discount ? `<span class="badge">-20%</span>` : ""}
      <img src="${product.image}" class="img-cover rounded">

      <div class="action-icons position-absolute top-50 end-0 translate-middle-y d-flex flex-column me-2">
        <button class="btn btn-light add-to-cart" title="Add to cart"><ion-icon name="bag-handle-outline"></ion-icon></button>
        <button class="btn btn-light" title="Add to wishlist"><ion-icon name="star-outline"></ion-icon></button>
        <button class="btn btn-dark" title="Compare"><ion-icon name="repeat-outline"></ion-icon></button>
      </div>
    </div>

    <div class="card-body text-center">
      <div class="mb-2">
        ${product.oldPrice ? `<del>$${product.oldPrice}</del>` : ""}
        <span class="fw-bold ms-2">$${product.price.toFixed(2)}</span>
      </div>
      <h6 class="card-title">${product.name}</h6>
      <div class="text-success mb-1">
        ★★★★★ <span class="text-muted">(5170 reviews)</span>
      </div>
    </div>
  `;

  container.appendChild(col);
});

let cartCount = 0;

document.addEventListener("click", function (e) {
  if (e.target.closest(".add-to-cart")) {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
  }
});

const under25Products = [
  {
    name: "Facial Cleanser",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-07.jpg",
    price: 22.00,
    oldPrice: 29.00,
    discount: true
  },
  {
    name: "Bio-shroom Rejuvenating Serum",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-08.jpg",
    price: 19.00,
    discount: false
  },
  {
    name: "Coffee Bean Caffeine Eye Cream",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-09.jpg",
    price: 21.00,
    discount: false
  },
  {
    name: "Facial Cleanser",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-10.jpg",
    price: 20.00,
    discount: false
  },
  {
    name: "Coffee Bean Caffeine Eye Cream",
    image: "https://codewithsadee.github.io/glowing/assets/images/product-11.jpg",
    price: 23.00,
    oldPrice: 29.00,
    discount: true
  }
];

const under25Container = document.getElementById("under25-list");

under25Products.forEach(product => {
  const col = document.createElement("div");
  col.className = "col card me-2 p-0 position-relative";

  col.innerHTML = `
    <div class="position-relative">
      ${product.discount ? `<span class="badge">-20%</span>` : ""}
      <img src="${product.image}" class="img-cover rounded">

      <div class="action-icons position-absolute top-50 end-0 translate-middle-y d-flex flex-column me-2">
        <button class="btn btn-light add-to-cart" title="Add to cart"><ion-icon name="bag-handle-outline"></ion-icon></button>
        <button class="btn btn-light" title="Add to wishlist"><ion-icon name="star-outline"></ion-icon></button>
        <button class="btn btn-dark" title="Compare"><ion-icon name="repeat-outline"></ion-icon></button>
      </div>
    </div>

    <div class="card-body text-center">
      <div class="mb-2">
        ${product.oldPrice ? `<del>$${product.oldPrice}</del>` : ""}
        <span class="fw-bold ms-2">$${product.price.toFixed(2)}</span>
      </div>
      <h6 class="card-title">${product.name}</h6>
      <div class="text-success mb-1">
        ★★★★★ <span class="text-muted">(5170 reviews)</span>
      </div>
    </div>
  `;

  under25Container.appendChild(col);
});
