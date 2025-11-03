import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../css/home.css";

import cake1 from "../assets/2f377798-467f-4927-a261-0cfdaef7f61a.jpg";
import cake2 from "../assets/e291cccd-becc-41c5-9c8e-986b08cf0520.jpg";
import cake3 from "../assets/bef6d1fc-9e61-44da-b9ed-343de5209c6f.jpg";
import cake4 from "../assets/41db4100-95b0-4214-84f7-feaa93ab4a9c.jpg";
import cake5 from "../assets/Triple Chocolate Mousse Cake.jpg";

// ✅ Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";


export default function Home() {
  useEffect(() => {
    const navbar = document.getElementById("navbar");
    const handleScroll = () => {
      if (window.scrollY > 50) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ====== NAVBAR ====== */}
      <nav
        id="navbar"
        className="navbar navbar-expand-lg navbar-light bg-light fixed-top mx-auto"
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Sweet Bliss 
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#new">New</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#whyus">Why Us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact Us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/auth">LogIn</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ====== HERO SECTION ====== */}
      <div className="container" style={{ marginTop: "120px" }}>
        <div className="row">
          <div id="carouselExampleFade" className="carousel slide carousel-fade col-md-6" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src={cake1} className="d-block w-100" alt="Cake 1" />
              </div>
              <div className="carousel-item">
                <img src={cake2} className="d-block w-100" alt="Cake 2" />
              </div>
              <div className="carousel-item">
                <img src={cake3} className="d-block w-100" alt="Cake 3" />
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          <div className="text-section col-md-6">
            <h1>Indulge in Sweet Perfection </h1>
            <p>
              Discover the <span>finest cakes</span> made with love, passion, and premium ingredients.  
              Each bite melts in your mouth with unforgettable flavor.
            </p>
            <button className="btn-pink">Order Now</button>
          </div>
        </div>
      </div>

      {/* ====== CATEGORIES ====== */}
      <div className="Cake-categories">
        <div className="Category"><i className="fas fa-birthday-cake"></i><p>Birthday Cakes</p></div>
        <div className="Category"><i className="fas fa-cookie-bite"></i><p>Cookies</p></div>
        <div className="Category"><i className="fas fa-ice-cream"></i><p>Ice Cream</p></div>
        <div className="Category"><i className="fas fa-mug-hot"></i><p>Coffee</p></div>
      </div>

      {/* ====== WHAT'S NEW SECTION ====== */}
      <section id="new" className="whats-new-section">
        <div className="left-text">
          <h2 className="whats-title">What's New</h2>
          <div className="underline"></div>
          <p className="whats-desc">
            Discover our latest cake creations, crafted with love and the finest ingredients to delight your taste buds.
          </p>
        </div>

        {/* ====== Swiper Slider ====== */}
        <div className="right-cards">
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            pagination={{ clickable: true }}
            modules={[Pagination, Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
          >
            <SwiperSlide>
              <div className="cake-card">
                <div className="upper-part">
                  <h3 className="cake-name choco">Choco</h3>
                  <img src={cake1} alt="Choco Cake" />
                </div>
                <div className="lower-part">
                  <p>Chocolate cake with dark chocolate frosting and chocolate shavings on top.</p>
                  <span className="price-tag">$4.99</span>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="cake-card">
                <div className="upper-part">
                  <h3 className="cake-name cherry">Cherry</h3>
                  <img src={cake2} alt="Cherry Pie" />
                </div>
                <div className="lower-part">
                  <p>Cherry pie topped with whipped cream and a cherry on top.</p>
                  <span className="price-tag">$5.00</span>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="cake-card">
                <div className="upper-part">
                  <h3 className="cake-name velvet">Velvet</h3>
                  <img src={cake3} alt="Velvet Cake" />
                </div>
                <div className="lower-part">
                  <p>Red velvet cake with cream cheese frosting and red velvet crumbs.</p>
                  <span className="price-tag">$6.00</span>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="cake-card">
                <div className="upper-part">
                  <h3 className="cake-name cookie">Cookie</h3>
                  <img src={cake4} alt="Cookie Cake" />
                </div>
                <div className="lower-part">
                  <p>Soft cookie dough layered with caramel and topped with chocolate chips.</p>
                  <span className="price-tag">$3.50</span>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      {/* ====== WHY CHOOSE US SECTION ====== */}
   {/* ====== WHY CHOOSE US SECTION ====== */}
<section id="whyus" className="why-choose">
  <div className="container">
    <div className="image">
      <img src={cake5} alt="Delicious Cake" />
    </div>
    <div className="text">
      <h2>Why Choose Our Cake?</h2>
      <p>
        At Sweet Bliss, we believe in creating more than just cakes; we craft unforgettable experiences. Our dedication to quality, creativity, and customer satisfaction sets us apart. Here are a few reasons why our cakes are the perfect choice for your special moments:
      </p>

      <ul className="reasons">
        <li><span>1</span>Freshly baked daily with high-quality ingredients  </li>
        <li><span>2</span>Handcrafted by expert pastry chefs </li>
        <li><span>3</span> 100% natural flavors — no preservatives or artificial colors</li>
      </ul>
    </div>
  </div>
</section>
<section className="text1">
  <div className="container">
    <p>
      Crafted with Love, Baked to Perfection
    </p>
    <div className="underline1"></div>
  </div>
</section>
{/* ====== CONTACT US SECTION ====== */}
<section id="contact" className="contact-section">
  <div className="container contact-container">
    {/* ===== Left: Form ===== */}
    <div className="contact-form">
      <div className="form-group">
        <label>Name</label>
        <input type="text" placeholder="Input your name" />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="email" placeholder="Input your email address" />
      </div>

      <div className="form-group">
        <label>Subject</label>
        <input type="text" placeholder="Input your subject" />
      </div>

      <div className="form-group">
        <label>Message</label>
        <textarea rows="4" placeholder="Input your message"></textarea>
      </div>

      <button type="submit" className="btn-pink">Send Message</button>
    </div>

    {/* ===== Right: Info ===== */}
    <div className="contact-info">
      <h5 className="small-title">Contact Us</h5>
      <h2 className="big-title">Get in Touch</h2>
      <p>
        We'd love to hear from you! Whether you have a question about our cakes, need assistance with an order, or just want to say hello, our team is here to help.
      </p>

      <div className="info-item">
        <i className="fas fa-envelope"></i>
        <div>
          <h6>Email Us</h6>
          <p>hello@example.com</p>
        </div>
      </div>

      <div className="info-item">
        <i className="fas fa-phone-alt"></i>
        <div>
          <h6>Call Us</h6>
          <p>+01 023-456-456</p>
        </div>
      </div>

      <div className="info-item">
        <i className="fas fa-globe"></i>
        <div>
          <h6>Our Website</h6>
          <p>example.com</p>
        </div>
      </div>

      <div className="info-item">
        <i className="fas fa-map-marker-alt"></i>
        <div>
          <h6>Our Location</h6>
          <p>25A Blossom Street, Sweetville, Fluffytown, CA 90210</p>
        </div>
      </div>

      <div className="social-icons">
        <a href="#"><i className="fab fa-instagram"></i></a>
        <a href="#"><i className="fab fa-facebook"></i></a>
        <a href="#"><i className="fab fa-twitter"></i></a>
        <a href="#"><i className="fab fa-pinterest"></i></a>
      </div>
    </div>
  </div>
</section>
{/* ====== FOOTER SECTION ====== */}
<footer className="footer-section">
  <div className="container footer-container">
    {/* ===== Left Column ===== */}
    <div className="footer-about">
      <h2 className="footer-logo">
        <span className="sweet"> Sweet  </span>
        <span className="cake">Bliss</span>
      </h2>
      <p>
        Indulge in our delightful cakes, crafted with love and the finest ingredients to make every moment sweeter.
      </p>
      <div className="social-icons">
        <a href="#"><i className="fab fa-instagram"></i></a>
        <a href="#"><i className="fab fa-facebook"></i></a>
        <a href="#"><i className="fab fa-twitter"></i></a>
        <a href="#"><i className="fab fa-pinterest"></i></a>
      </div>
    </div>

    {/* ===== Middle Column ===== */}
    <div className="footer-links">
      <h5>Quick Links</h5>
      <ul>
        <li><i className="fas fa-angle-right"></i> <a href="#new">New</a></li>
        <li><i className="fas fa-angle-right"></i> <a href="#whyus">Why Us</a></li>
        <li><i className="fas fa-angle-right"></i> <a href="#contect">Contact Us</a></li>
        <li><i className="fas fa-angle-right"></i> <a href="#">Sign In</a></li>
        <li><i className="fas fa-angle-right"></i> <a href="#">Sign Up</a></li>
      </ul>
    </div>

    {/* ===== Right Column ===== */}
    <div className="footer-info">
      <h5>Information</h5>
      <ul>
        <li><i className="fas fa-envelope"></i> hello@example.com</li>
        <li><i className="fas fa-globe"></i> example.com</li>
        <li><i className="fas fa-phone"></i> +01 023-456-456</li>
        <li><i className="fas fa-map-marker-alt"></i> 25A Blossom Street, Sweetville, Fluffytown, CA 90210</li>
      </ul>
    </div>
  </div>
</footer>

 </>
  );  
}

