export default function About() {
  return `
    <section class="hero small">
      <h1>About VSOLAR</h1>
      <p>Leading provider of renewable energy solutions.</p>
    </section>

    <section class="contact" id="contact">
      <img src="https://picsum.photos/500/500?about"/>
      <form action="https://formsubmit.co/your@email.com" method="POST">
        <h2>Get in Touch</h2>
        <input type="text" name="name" placeholder="Full Name" required/>
        <input type="email" name="email" placeholder="Email Address" required/>
        <textarea name="description" placeholder="Your Message" required></textarea>
        <button type="submit" class="btn">Submit</button>
      </form>
    </section>
  `
}
