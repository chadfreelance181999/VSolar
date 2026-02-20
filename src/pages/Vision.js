export default function Vision() {
  return `
    <section class="hero small">
      <h1>Vision & Mission</h1>
      <p>Empowering communities with clean, accessible solar energy.</p>
    </section>

    <section class="contact" id="contact">
      <img src="https://picsum.photos/500/500?vision"/>
      <form action="https://formsubmit.co/your@email.com" method="POST">
        <h2>Contact Us</h2>
        <input type="text" name="name" placeholder="Full Name" required/>
        <input type="email" name="email" placeholder="Email Address" required/>
        <textarea name="description" placeholder="Your Message" required></textarea>
        <button type="submit" class="btn">Submit</button>
      </form>
    </section>
  `
}
