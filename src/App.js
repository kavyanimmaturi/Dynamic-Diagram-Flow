import './App.css';
import DiagramFlow from './Components/DiagramFlow';
import Sidebar from './Components/Sidebar';
import { DiagramProvider } from './Context/DiagramContext';

function App() {
  return (
    <DiagramProvider>
      <div className='App'>
        <Sidebar/>
        <DiagramFlow/>
      </div>
    </DiagramProvider>
    
  );
}

export default App;
