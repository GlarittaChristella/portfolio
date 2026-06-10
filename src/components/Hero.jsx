import profile from "../assets/image.png";

function Hero() {
  return (
    <div id="home" className="hero">
    <img src={profile} alt="Profile" className="profile-img" />
    <h1>Glaritta Christella</h1>
    <p>Frontend Developer & React Enthusiast</p>
    <div className="hero-btns">
    <a href="/resume.pdf" download>
    <button>Resume</button></a>
    <a href="https://github.com/GlarittaChristella" target="_blank" rel="noreferrer">
    <button>GitHub</button>
    </a>
    </div>
    </div>
  );
}

export default Hero;