import '../style/global.css'

export default function Navbar() {
  return `
    <nav class="navbar">
      <img src="/images/logo.png" class="logo"/>
      <div class="nav-links">
        <a href="/" data-link>Home</a>
        <a href="/about" data-link>About Company</a>
        <a href="/vision" data-link>Vision & Mission</a>
        <a href="#contact" class="btn">Contact Us</a>
      </div>
    </nav>
  `
}
