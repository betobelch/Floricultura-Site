// Product Detail Page JavaScript

// Image Gallery
const mainImage = document.getElementById("mainImage")
const thumbnails = document.querySelectorAll(".thumbnail")

thumbnails.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const imageUrl = thumb.getAttribute("data-image")
    mainImage.src = imageUrl

    thumbnails.forEach((t) => t.classList.remove("active"))
    thumb.classList.add("active")
  })
})

// Size Selection
const sizeButtons = document.querySelectorAll(".size-btn")
const priceDisplay = document.getElementById("productPrice")
let currentPrice = 280

sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")

    currentPrice = Number.parseInt(btn.getAttribute("data-price"))
    updatePrice()
  })
})

// Color Selection
const colorButtons = document.querySelectorAll(".color-btn")

colorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    colorButtons.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")
  })
})

// Quantity Selector
const quantityInput = document.getElementById("quantity")
const decreaseBtn = document.getElementById("decreaseQty")
const increaseBtn = document.getElementById("increaseQty")

decreaseBtn.addEventListener("click", () => {
  const value = Number.parseInt(quantityInput.value)
  if (value > 1) {
    quantityInput.value = value - 1
  }
})

increaseBtn.addEventListener("click", () => {
  const value = Number.parseInt(quantityInput.value)
  if (value < 10) {
    quantityInput.value = value + 1
  }
})

function updatePrice() {
  priceDisplay.textContent = `R$ ${currentPrice.toFixed(2).replace(".", ",")}`
}

// Add to Cart
const addToCartBtn = document.querySelector(".btn-add-cart")

addToCartBtn.addEventListener("click", () => {
  const selectedSize = document.querySelector(".size-btn.active").getAttribute("data-size")
  const selectedColor = document.querySelector(".color-btn.active").getAttribute("data-color")
  const quantity = quantityInput.value

  console.log("[v0] Produto adicionado ao carrinho:", {
    produto: "Buquê Clássico",
    tamanho: selectedSize,
    cor: selectedColor,
    quantidade: quantity,
    preco: currentPrice,
  })

  // Visual feedback
  addToCartBtn.textContent = "✓ Adicionado!"
  addToCartBtn.style.background = "#22c55e"
  addToCartBtn.style.borderColor = "#22c55e"

  setTimeout(() => {
    addToCartBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
      Adicionar ao Carrinho
    `
    addToCartBtn.style.background = ""
    addToCartBtn.style.borderColor = ""
  }, 2000)
})

// Favorite Button
const favoriteBtn = document.querySelector(".btn-favorite")

favoriteBtn.addEventListener("click", () => {
  favoriteBtn.classList.toggle("active")

  if (favoriteBtn.classList.contains("active")) {
    console.log("[v0] Produto adicionado aos favoritos")
  } else {
    console.log("[v0] Produto removido dos favoritos")
  }
})

// Product Tabs
const tabButtons = document.querySelectorAll(".tab-btn")
const tabPanels = document.querySelectorAll(".tab-panel")

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetTab = btn.getAttribute("data-tab")

    tabButtons.forEach((b) => b.classList.remove("active"))
    tabPanels.forEach((p) => p.classList.remove("active"))

    btn.classList.add("active")
    document.getElementById(targetTab).classList.add("active")
  })
})
