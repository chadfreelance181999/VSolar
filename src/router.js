import Home from './pages/Home.js'
import About from './pages/About.js'
import Vision from './pages/Vision.js'
import Navbar from './components/Navbar.js'
import Footer from './components/Footer.js'

const routes = {
  '/': Home,
  '/about': About,
  '/vision': Vision
}

export function initRouter() {
  renderRoute()
  window.addEventListener('popstate', renderRoute)
}

function renderRoute() {
  const path = window.location.pathname
  const page = routes[path] ?? Home

  const app = document.getElementById('app')

  app.innerHTML = `
    ${Navbar()}
    ${page()}
    ${Footer()}
  `

  setupLinks()
}

function setupLinks() {
  document.querySelectorAll('[data-link]').forEach(link => {
    link.onclick = (e) => {
      e.preventDefault()
      const href = link.getAttribute('href')
      window.history.pushState({}, '', href)
      renderRoute()
    }
  })
}
