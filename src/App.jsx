

import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <ProfileCard
        name="Taiba Rehman"
        designation="Frontend Developer"
        bio="I am a passionate and creative frontend developer who enjoys turning ideas into beautiful and user-friendly websites. I love exploring new technologies, improving my coding skills, and building projects that combine creativity with functionality. I believe in continuous learning, attention to detail, and creating digital experiences that make a difference."
        image="/myphoto.jpeg"
      />
      
    </div>
  );
}

export default App;
