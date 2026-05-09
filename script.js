let products = [
    {
        title: "Sweater",
        image: "images/products/images-removebg-preview.png",
        price: 13
    },
    {
        title: "Shirt",
        image: "/images/products/casual-plaid-jacket-shirt-isolated-260nw-2727329443-removebg-preview.png",
        price: 15
    },
     {
        title: "Sweater",
        image: "images/products/144e2f9d576711d8ffdb35c02635041b__1_-removebg-preview.png",
        price: 16
    },
    {
        title: "Jeans",
        image: "images/products/777.png",
        price: 20
    },
    {
        title: "Necklace",
        image: "images/products/none-50684892.png",
        price: 5
    },
]

products = products.map((product, index) => (
    {
    id: index + 1,
    ... product
    }
))

console.table(products)

let productsContainer = document.querySelector(".catalogue__items")

products.forEach(function(product){
    productsContainer.innerHTML += ` <div class="product-card">
                        <img src="${product.image}" alt="" class="product-card__img">
                        <p class="product-card__title">${product.title}</p>

                        <div class="product-card__footer">
                            <p class="product-card__price">${product.price}$</p>
                            <button class="product-card__buy">Add to cart</button>
                        </div>
                    </div>`
})