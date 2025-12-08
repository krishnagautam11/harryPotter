import './styles/style.css';
import './styles/base.css';
import { Harry } from './components/Harry';
import { VideoBg } from './components/videoBg/VideoBg';
import "react-loading-skeleton/dist/skeleton.css";

function App() {
  return (
    <>
      <VideoBg />
      <Harry />
    </>
  );
}

export default App;
