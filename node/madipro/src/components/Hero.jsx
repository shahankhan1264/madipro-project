import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>
          Your <span>Health,</span>
          <br />
          Our <span>Priority</span>
        </h1>
        <p>
          Order medicines & health products online and get fast delivery at your
          doorstep.
        </p>
        <div className="hero-buttons">
          <a className="primary-btn" href="/">
            <span className="pill-icon" />
            Shop Medicines
          </a>
          <a className="secondary-btn" href="/">
            <span className="upload-icon" />
            Upload Prescription
          </a>
        </div>
        <div className="trust-row">
          <div>
            <span className="trust-icon shield-icon" />
            <strong>100% Genuine</strong>
            <small>Products</small>
          </div>
          <div>
            <span className="trust-icon delivery-icon" />
            <strong>Fast Delivery</strong>
            <small>At Your Doorstep</small>
          </div>
          <div>
            <span className="trust-icon lock-icon" />
            <strong>Secure Payment</strong>
            <small>Multiple Options</small>
          </div>
        </div>
      </div>

      <div className="hero-visual" aria-label="Medical products">
        <div className="plant">
          <span />
          <span />
          <span />
          <span />
          <div />
        </div>
        <div className="shopping-bag">
          <div className="bag-handle left" />
          <div className="bag-handle right" />
          <span className="bag-cross">+</span>
          <strong>madipro</strong>
          <small>Medical Store</small>
        </div>
        <div className="bottle vitamin">
          <span className="cap" />
          <strong>VITAMIN</strong>
          <b>D3</b>
          <small>60 tablets</small>
        </div>
        <div className="bottle syrup">
          <span className="cap" />
          <strong>COUGH</strong>
          <b>SYRUP</b>
          <small>100 ml</small>
        </div>
        <div className="bottle disinfectant">
          <span className="cap" />
          <strong>DISINFECTANT</strong>
          <b>LIQUID</b>
          <small>500 ml</small>
        </div>
        <div className="tablet-strip strip-one">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="tablet-strip strip-two">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="thermometer">
          <span />
          <i />
        </div>
        <div className="loose-pills">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

export default Hero;
