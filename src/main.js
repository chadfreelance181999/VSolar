import { initRouter } from './router.js'

window.addEventListener('DOMContentLoaded', () => {
  initRouter()

  const slider = document.querySelector('.slider')
  const products = Array.from(document.querySelectorAll('.product'))
  const nextBtn = document.getElementById('next')
  const prevBtn = document.getElementById('prev')

  let currentIndex = 0

  // Clone first and last items for seamless looping
  const firstClone = products[0].cloneNode(true)
  const lastClone = products[products.length - 1].cloneNode(true)
  slider.appendChild(firstClone)
  slider.insertBefore(lastClone, products[0])

  // Update products array after cloning
  const allProducts = Array.from(document.querySelectorAll('.product'))

  function getProductWidth() {
    return allProducts[0].offsetWidth + 10 // margin-right
  }

  let productWidth = getProductWidth()
  let maxIndex = allProducts.length - 3.5 // visible items count
  let isTransitioning = false

  // Set initial position to the first original product
  slider.style.transform = `translateX(-${productWidth}px)`

  function moveSlider(index) {
    if (isTransitioning) return
    isTransitioning = true
    slider.style.transition = 'transform 0.5s ease'
    slider.style.transform = `translateX(-${productWidth * (index + 1)}px)`

    // After transition, reset without animation if at clone
    slider.addEventListener('transitionend', () => {
      isTransitioning = false
      if (index < 0) {
        currentIndex = products.length - 1
        slider.style.transition = 'none'
        slider.style.transform = `translateX(-${productWidth * (currentIndex + 1)}px)`
      }
      if (index >= products.length) {
        currentIndex = 0
        slider.style.transition = 'none'
        slider.style.transform = `translateX(-${productWidth * (currentIndex + 1)}px)`
      }
    }, { once: true })
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++
    moveSlider(currentIndex)
  })

  prevBtn.addEventListener('click', () => {
    currentIndex--
    moveSlider(currentIndex)
  })

  window.addEventListener('resize', () => {
    productWidth = getProductWidth()
    slider.style.transition = 'none'
    slider.style.transform = `translateX(-${productWidth * (currentIndex + 1)}px)`
  })
})
