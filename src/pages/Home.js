export default function Home() {
  return `
    <section class="hero">
      <div class="hero-container">
        <h1 class="hero-title">Powering a Brighter Tomorrow</h1>
        <p class="hero-subtitle">VSOLAR delivers innovative and sustainable solar energy solutions.</p>
        <a href="#contact" class="btn">Inquire Now</a>
      </div>
    </section>

    <section class="value-prop section">
      <h2 class="value-title">Core Values</h2>
      <div class="value-content">
        <div class="grid-3">
          <div class="card">
            <img src="https://picsum.photos/300/200?1"/>
            <h3 class="card-title">Visionary Leadership</h3>
            <p class="card-description">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old</p>
          </div>
          <div class="card">
            <img src="https://picsum.photos/300/200?2"/>
            <h3 class="card-title">Value Creation</h3>
            <p class="card-description">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old</p>
          </div>
          <div class="card">
            <img src="https://picsum.photos/300/200?3"/>
            <h3 class="card-title">Verified Quality</h3>
            <p class="card-description">Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old</p>
          </div>
        </div>
      </div>
    </section>

    <section class="services section">
      <div class="service-container">
        <h2 class="service-title">Our Services</h2>
        <div class="flex-grid">
          <div class="card-service">
            <img class="card-service-image" src="https://picsum.photos/300/200?service=1"/>
            <h3 class="card-service-title">Residential Solar Installation</h3>
            <p class="card-service-description">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <button class="btn-blue">See More</button>
          </div>
          <div class="card-service">
            <img class="card-service-image" src="https://picsum.photos/300/200?service=1"/>
            <h3 class="card-service-title">Businesses' Solar Solutions</h3>
            <p class="card-service-description">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <button class="btn-blue">See More</button>
          </div>
          <div class="card-service">
            <img class="card-service-image" src="https://picsum.photos/300/200?service=1"/>
            <h3 class="card-service-title">Solar Systems Design & Engineering</h3>
            <p class="card-service-description">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <button class="btn-blue">See More</button>
          </div>
          <div class="card-service">
            <img class="card-service-image" src="https://picsum.photos/300/200?service=1"/>
            <h3 class="card-service-title">Grid-Tied & Hybrid Solar Systems</h3>
            <p class="card-service-description">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <button class="btn-blue">See More</button>
          </div>
          <div class="card-service">
            <img class="card-service-image" src="https://picsum.photos/300/200?service=1"/>
            <h3 class="card-service-title">Solar Systems Upgrades & Expansion</h3>
            <p class="card-service-description">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <button class="btn-blue">See More</button>
          </div>
          <div class="card-service">
            <img class="card-service-image" src="https://picsum.photos/300/200?service=1"/>
            <h3 class="card-service-title">Maintenance & Technical Support</h3>
            <p class="card-service-description">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <button class="btn-blue">See More</button>
          </div>
        </div>
      </div>
    </section>

    <section class="products section">
      <div class="product-container">
        <h2 class="product-title-heading">Our Products</h2>

        <div class="slider-controls">
          <button id="prev">&lt;</button>
          <button id="next">&gt;</button>
        </div>

        <div class="slider-wrapper">
          <div class="slider">
            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=1"/>
              <h3 class="product-title">Solar Panels (Mono & Poly)</h3>
              <p class="product-description">High‑efficiency solar panel system.</p>
              <p class="product-price">$1999</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=2"/>
              <h3 class="product-title">Solar Inverters</h3>
              <p class="product-description">High‑efficiency inverter for solar systems.</p>
              <p class="product-price">$1499</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=3"/>
              <h3 class="product-title">Solar Batteries & Storage</h3>
              <p class="product-description">Store energy efficiently for nighttime use.</p>
              <p class="product-price">$1799</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=4"/>
              <h3 class="product-title">Solar Monitoring Systems</h3>
              <p class="product-description">Track your energy usage in real-time.</p>
              <p class="product-price">$999</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=5"/>
              <h3 class="product-title">Mounting Structures & Racking</h3>
              <p class="product-description">Durable structures for solar panels.</p>
              <p class="product-price">$699</p>
            </div>

                        <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=1"/>
              <h3 class="product-title">Solar Panels (Mono & Poly)</h3>
              <p class="product-description">High‑efficiency solar panel system.</p>
              <p class="product-price">$1999</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=2"/>
              <h3 class="product-title">Solar Inverters</h3>
              <p class="product-description">High‑efficiency inverter for solar systems.</p>
              <p class="product-price">$1499</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=3"/>
              <h3 class="product-title">Solar Batteries & Storage</h3>
              <p class="product-description">Store energy efficiently for nighttime use.</p>
              <p class="product-price">$1799</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=4"/>
              <h3 class="product-title">Solar Monitoring Systems</h3>
              <p class="product-description">Track your energy usage in real-time.</p>
              <p class="product-price">$999</p>
            </div>

            <div class="product">
              <img class="product-image" src="https://picsum.photos/250/200?product=5"/>
              <h3 class="product-title">Mounting Structures & Racking</h3>
              <p class="product-description">Durable structures for solar panels.</p>
              <p class="product-price">$699</p>
            </div>
          </div>
        </div>
      </div>
    </section>



    <section class="section why">
    <div class="why-container">
      <div class="why-containers">
        <h3 class="why-title">Why Choose VSOLAR?</h3>
          <div class="intro">
            Electricity costs continue to rise. Power interruptions affect productivity.
            The future of energy is renewable — and the time to act is now.
          </div>

          <div class="highlight">
            By choosing VSolar, you are not just installing solar panels.<br>
            You are:
          </div>

          <div class="benefits">
            <p>✓ Reducing your monthly electricity expenses</p>
            <p>✓ Protecting your business or home from rising utility rates</p>
            <p>✓ Increasing your property value</p>
            <p>✓ Securing long-term energy independence</p>
            <p>✓ Contributing to a cleaner and more sustainable future</p>
          </div>

          <div class="footer-text">
            Our expert team ensures a seamless process — from consultation and design
            to installation and after-sales support. We deliver quality, efficiency,
            and results you can measures.
          </div>
        </div>
      </div>
    </section>

    <section class="section contact" id="contact">
      <div class="contact-container">
        <img src="/public/images/contact.webp"/>
        <form action="https://formsubmit.co/your@email.com" method="POST">
          <h3 class="contact-title">Contact Us</h3>
          <input type="text" name="name" placeholder="Full Name" required/>
          <input type="email" name="email" placeholder="Email Address" required/>
          <textarea name="description" placeholder="Your Message" required></textarea>
          <button type="submit" class="btn">Submit</button>
        </form>
      </div>
    </section>
  `
}
