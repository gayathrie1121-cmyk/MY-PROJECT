import React from 'react';
import './App.css';

function App() {
  return (
    <div className="outer-wrap">
      <div className="main-905-frame">
        
        {/* --- 1. NAVBAR --- */}
        <nav className="navbar-fixed">
          <div className="nav-logo">The Wall</div>
          <div className="nav-links-center">
            <span>About</span><span>Features</span><span>Applications</span><span>Products</span><span>Resale</span>
          </div>
          <button className="btn-contact-top">Contact</button>
        </nav>

        {/* --- 2. HERO --- */}
        <header className="hero-section">
          <div className="side-icons-hero">
            <img src="/linkedin.png" alt="" /><img src="/facebook.png" alt="" /><img src="/instagram.png" alt="" />
          </div>
          <div className="hero-text-container-group">
            <h1 className="hero-h1-samsung">Samsung the Wall Series</h1>
            <p className="hero-specs-line">110 2K &nbsp;|&nbsp; 146 2K &nbsp;|&nbsp; 146 4K</p>
          </div>
          <div className="hero-cta-area-v2">
            <p className="price-label-v2">Offer Price : <span className="price-val-white">34,399 AED</span></p>
            <button className="btn-buy-now-outline">Buy Now</button>
            {/* Tagline per Figma: 18px, weight 400, below Buy Now */}
            <p className="hero-micro-tagline-bottom">World's first MICROLED technology</p>
          </div>
        </header>

        {/* --- 3. KEY FEATURES --- */}
        <section className="features-area">
          <h2 className="title-30">Key Features</h2>
          <div className="features-grid">
            <FeatureCard img="/feature1.png" title="Micro LED Technology" desc="Witness an unmatched image presentation" />
            <FeatureCard img="/feature2.png" title="One-of-a-kind Visuals" desc="Experience pure visual innovation" />
            <FeatureCard img="/feature3.png" title="Infinity Design" desc="Choose from a diverse selection" />
            <FeatureCard img="/feature4.png" title="Total UX" desc="Subtle refinement in a seamless design" />
          </div>
        </section>

        {/* --- 4. VIDEO SECTION --- */}
        <section className="video-section-restored">
          <div className="video-overlay-play">
            <div className="play-circle-v2">
               <div className="play-triangle"></div>
            </div>
          </div>
        </section>

        {/* --- 5, 6, 7. TECHNOLOGY BLOCKS --- */}
        <TechBlock title="Black Seal Technology" img="/black-seal.png" desc="The fusion of an exceptionally black base with specialised Black Seal Technology." />
        <TechBlock title="Ultra Chroma Technology" img="/ultra-chroma.png" desc="Produces vibrant and natural colour for an awe-inspiring visual experience." />
        <TechBlock title="AI Upscaling Technology" img="/ai-upscaling.png" desc="Intuitive resolution-to-screen size adaption for a truly immersive experience." />

        {/* --- 8. QUANTUM HDR --- */}
        <div className="tech-slide">
          <h2 className="title-30">Quantum HDR Technology</h2>
          <div className="hdr-container">
            <img src="/quantum-hdr.png" alt="" className="hdr-base" />
            <div className="hdr-blur-right"></div>
            <div className="hdr-slider-circle"></div>
          </div>
        </div>

        {/* --- 9, 10. SPLIT BG SLIDES --- */}
        <div className="split-bg-slide" style={{backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.7), transparent), url('/for-living.jpg')"}}>
          <div className="split-content"><h2>For Living</h2><p>Distinguish your residence with an elegant centerpiece.</p>
          <button className="brochure-white-btn"><img src="/download-icon.png" alt="" /> <span>Download Brouchure</span></button></div>
        </div>
        <div className="split-bg-slide" style={{backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.7), transparent), url('/for-business.jpg')"}}>
          <div className="split-content"><h2 style={{fontSize: '32px'}}>For Business</h2><p>Illuminate the value of your business.</p>
          <button className="brochure-white-btn"><img src="/download-icon.png" alt="" /> <span>Download Brouchure</span></button></div>
        </div>

        {/* --- 11, 12, 13. INDUSTRY WHITE SECTIONS --- */}
        <div className="white-staggered-wrap">
          <IndustryRow img="/automotive.png" title="Automotive" desc="Showcase vehicle design and performance in stunning visual clarity." />
          <IndustryRow img="/control-room.png" title="Control Room" desc="Ensure decision makers are empowered with secure information." isReverse />
          <IndustryRow img="/corporate.png" title="Corporate" desc="The Wall is the standout centerpiece for virtually any lobby." />
          <IndustryRow img="/retail.png" title="Retail" desc="Lure customers into stores and increase revenue." isReverse />
          <IndustryRow img="/residential.png" title="Residential" desc="Distinguish your residence with an elegant centrepiece." />
          <IndustryRow img="/studio.png" title="Studio" desc="Accurate and efficient content during live broadcasts." isReverse />
        </div>

        {/* --- 14. SHOP PRODUCTS --- */}
        <section className="shop-section-white">
          <h2 className="title-30 dark-text">Shop The Wall Products</h2>
          <div className="shop-grid">
            <ProductItem img="/prod-marble.png" title="The Wall (P1.2)" /><ProductItem img="/prod-marble.png" title="The Wall (P1.6)" />
            <ProductItem img="/prod-vibrant.png" title="The Wall - Remote Power Ready (P0.84)" /><ProductItem img="/prod-vibrant.png" title="The Wall - Remote Power Ready (P1.2)" />
            <ProductItem img="/prod-vibrant.png" title="The Wall - Remote Power Ready (P1.6)" /><ProductItem img="/prod-vibrant.png" title="The Wall Professional Bundle" />
          </div>
        </section>

        {/* --- 15. EXPLORE OUR OTHER OPTIONS --- */}
        <section className="explore-options-section">
          <h2 className="explore-main-header">Explore Our Other Options</h2>
          <div className="explore-grid">
            <div className="explore-col"><div className="explore-img-box-left"><img src="/option-all-in-one.png" alt="" /></div><h4 className="opt-title">The Wall (All-In-One-Series)</h4><p className="opt-subtitle">Speaker And Control Unit In-Built</p></div>
            <div className="explore-col"><div className="explore-img-box-right"><img src="/option-custom-in.png" alt="" /></div><h4 className="opt-title">The Wall (Custom-In Wall Series)</h4><p className="opt-subtitle">Speaker And Control Unit Sold Seperately</p></div>
          </div>
          <button className="btn-get-quote">Get Quote</button>
        </section>

        {/* --- 16. FOR RESALE --- */}
        <section className="slide-section-black resale-bg">
          <h2 className="resale-main-title">For Resale</h2>
          <div className="resale-image-group">
            <img src="/resale-1.png" alt="" className="resale-img-1" />
            <img src="/resale-2.png" alt="" className="resale-img-2" />
            <img src="/resale-3.png" alt="" className="resale-img-3" />
          </div>
          <div className="benefits-box">
            <h3 className="benefits-header">Benefits</h3>
            <div className="benefits-grid">
              <div className="benefit-item"><img src="/arrow-icon.png" alt="" /> <span>Tailored Solutions And Support Services</span></div>
              <div className="benefit-item"><img src="/arrow-icon.png" alt="" /> <span>Best Discounted Price</span></div>
              <div className="benefit-item"><img src="/arrow-icon.png" alt="" /> <span>Strategic Marketing And Branding Opportunities</span></div>
              <div className="benefit-item"><img src="/arrow-icon.png" alt="" /> <span>Exclusive Access To Cutting-Edge Technology</span></div>
            </div>
          </div>
          <button className="btn-contact-us">Contact us</button>
        </section>

        {/* --- 17. GREATNESS IN ANY SPACE --- */}
        <section className="slide-section-black">
          <div className="greatness-header">
            <h2 className="greatness-title">Greatness In Any Space</h2>
            <p className="greatness-subtitle">Sophisticated Both Inside And Out, The Wall Is A Visual Complement For Your Space.</p>
          </div>
          <div className="greatness-grid-box">
             <div className="col-left">
                <img src="/any-space-1.png" alt="" className="img-219x120" />
                <img src="/any-space-2.png" alt="" className="img-219x120" />
                <img src="/any-space-3.png" alt="" className="img-219x120" />
             </div>
             <div className="col-right">
                <img src="/any-space-main.png" alt="" className="img-457x249" />
                <div className="row-bottom">
                   <img src="/any-space-4.png" alt="" className="img-229x120" />
                   <img src="/any-space-5.png" alt="" className="img-219x120" />
                </div>
             </div>
          </div>
        </section>

        {/* --- 18. GET IN TOUCH --- */}
        <section className="slide-section-black contact-section">
          <div className="contact-container">
            <div className="contact-info">
              <h2 className="contact-title">Get In Touch</h2>
              <p className="contact-desc">
                Get In Touch With Our Sales Team To Discuss Tailored Solutions For Your Business. 
                You Can Call (866) 726-4249 To Talk To An Expert Now, Or Use The Form Below To Submit Your Requests.
              </p>
              <div className="contact-details">
                <div className="contact-row"><img src="/mail-icon.png" alt="" className="contact-icon-fixed" /><span>lorem ipsum @ gmail.com</span></div>
                <div className="contact-row"><img src="/phone-icon.png" alt="" className="contact-icon-fixed" /><span>888 55 6 11 23</span></div>
                <div className="contact-row"><img src="/loc-icon.png" alt="" className="contact-icon-fixed" /><span>Lorem Ipsum</span></div>
              </div>
            </div>
            <div className="contact-form-box">
              <h3 className="form-title">Message</h3>
              <form className="main-form">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Mail" />
                <textarea placeholder="Message"></textarea>
                <button type="submit" className="form-submit-btn">Submit</button>
              </form>
            </div>
          </div>
          <div className="footer-socials">
            <img src="/instagram.png" alt="" className="social-icon-fixed" />
            <img src="/facebook.png" alt="" className="social-icon-fixed" />
            <img src="/linkedin.png" alt="" className="social-icon-fixed" />
          </div>
        </section>

      </div>
    </div>
  );
}

// Helpers
const FeatureCard = ({ img, title, desc }) => (
  <div className="f-item"><img src={img} alt="" /><div className="f-item-overlay"><h6>{title}</h6><p>{desc}</p></div></div>
);
const TechBlock = ({ title, img, desc }) => (
  <div className="tech-slide"><h2 className="title-30">{title}</h2><p className="p-desc">{desc}</p><div className="tech-border-img"><img src={img} alt="" /></div></div>
);
const IndustryRow = ({ img, title, desc, isReverse }) => (
  <div className={`ind-row ${isReverse ? 'rev' : ''}`}><div className="ind-img-box"><img src={img} alt="" /></div><div className="ind-text-box"><h3>{title}</h3><p>{desc}</p><button className="brochure-dark-btn"><img src="/download-dark.png" alt="" /> <span>Download Brouchure</span></button></div></div>
);
const ProductItem = ({ img, title }) => (
  <div className="shop-item"><div className="shop-img-holder"><img src={img} alt="" /></div><p className="shop-name">{title}</p><button className="shop-buy-btn">Buy Now</button></div>
);

export default App;