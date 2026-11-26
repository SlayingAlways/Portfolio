import Navigation from './components/Navigation';
import { useIntersectionObserver } from "./hooks/useIntersectionObserver";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Project.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import Skills from "./components/Skills.jsx";
import Contact from './components/Contact.jsx';

const App =() => {
  const hasAnimated = useIntersectionObserver();

  return(
      <div>
        <Navigation/>
        <Hero hasAnimated={hasAnimated} ></Hero>
        <About hasAnimated={hasAnimated} />
        <Projects hasAnimated={hasAnimated} />
        <MusicPlayer />
        <Skills hasAnimated={hasAnimated} />
        <Contact hasAnimated={hasAnimated} />
      </div>
  );
};

export default App;