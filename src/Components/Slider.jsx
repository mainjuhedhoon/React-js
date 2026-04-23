function Slider() {
  return (
    <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
      
      {/* Indicators */}
      <div className="carousel-indicators">
        <button data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
        <button data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
        <button data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        
        <div className="carousel-item active">
          <img src="https://picsum.photos/1200/400?1" className="d-block w-100" alt="1" />
          <div className="carousel-caption">
            <h3>Welcome</h3>
            <p>This is my website</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src="https://picsum.photos/1200/400?2" className="d-block w-100" alt="2" />
          <div className="carousel-caption">
            <h3>My Work</h3>
            <p>Check my projects</p>
          </div>
        </div>

        <div className="carousel-item">
          <img src="https://picsum.photos/1200/400?3" className="d-block w-100" alt="3" />
          <div className="carousel-caption">
            <h3>Contact Me</h3>
            <p>Let's connect</p>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}

export default Slider;