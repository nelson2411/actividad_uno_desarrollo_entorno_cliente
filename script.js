// Use Fake Store API
const API_URL = "https://fakestoreapi.com/products"

// Class #1 : Fetching Data from an API
console.log("script.js loaded — running initialization")

class GetProductsInfo {
  constructor(apiUrl) {
    this.apiUrl = apiUrl
  }

  async fetchProducts() {
    try {
      const response = await fetch(this.apiUrl)
      if (!response.ok) throw new Error("Network response was not ok")

      const data = await response.json()
      console.log("Fetched products (raw):", data)

      const normalized = data.map((p) => ({
        productName: p.title,
        description: p.description,
        sku: String(p.id),
        price: Number(p.price),
      }))

      console.log("Fetched products (normalized):", normalized)
      return normalized
    } catch (error) {
      console.error("Fetch error:", error)
      // Ensure callers always get an array
      return []
    }
  }
}

// Class #2: Displaying products in a CSS Grid

class DisplayProductsGrid {
  constructor(products, container) {
    this.products = products
    this.container = container
  }

  render() {
    this.container.innerHTML = ""

    this.products.forEach((product) => {
      const card = document.createElement("div")
      card.classList.add("product-card")

      card.innerHTML = `
      <h2>${product.productName}</h2>
      <p>${product.description}</p>
      <p><strong>SKU:</strong> ${product.sku}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
      <button data-sku="${product.sku}">Add to Cart</button>
      `

      this.container.appendChild(card)
    })
  }
}

// Class #3 Add one product to the shopping cart
class AddOneProductToCart {
  constructor(cart) {
    this.cart = cart
  }

  add(product) {
    this.cart.push(product)
    alert(`${product.productName} added to cart!`)
  }
}

// Class #4: Get and display cart products
class GetCartProducts {
  constructor(cart, container) {
    this.cart = cart
    this.container = container
  }

  render() {
    // Clear container
    this.container.innerHTML = ""

    if (!this.cart || this.cart.length === 0) {
      const li = document.createElement("li")
      li.textContent = "Your cart is empty."
      this.container.appendChild(li)
      return
    }

    this.cart.forEach((product) => {
      const li = document.createElement("li")
      li.textContent = `${product.productName} - $${product.price.toFixed(2)}`
      this.container.appendChild(li)
    })
  }
}

// Main App Logic

// DOM Elements
const productsContainer = document.getElementById("products-container")
const cartContainer = document.getElementById("cart-container")
// Target the UL inside the cart for list items
const cartItemsList = document.getElementById("cart-items")

// Cart Array
const cart = []

;(async function init() {
  const productsApi = new GetProductsInfo(API_URL)
  const products = await productsApi.fetchProducts()
  const displayProducts = new DisplayProductsGrid(products, productsContainer)
  const addToCart = new AddOneProductToCart(cart)
  const displayCart = new GetCartProducts(cart, cartItemsList)
  displayProducts.render()

  productsContainer.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
      const sku = event.target.getAttribute("data-sku")
      const product = products.find((p) => p.sku === sku)
      if (product) {
        addToCart.add(product)
        displayCart.render()
      }
    }
  })
})()
