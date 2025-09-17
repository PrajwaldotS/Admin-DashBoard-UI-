import './App.css'
import Sidebar from './components/Sidebar';
import MainDash from './components/mainDash';
import Right from './components/Rightside/Right';
function App() {
  return (
    <div className="App">
        <div className="AppGlass">
            <Sidebar/>
            <MainDash/>
            <Right/>
          </div>
    </div>
  );
}

export default App;
