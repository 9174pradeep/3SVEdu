import logo from './logo.svg';
import './App.css';
import './Gallery';
function App() {
  return (
    <div className="App">
      <header className="App-header">
      <h1>Welcome to My Gallery App</h1>
      </header>
      <main>
        <Gallery /> {/* Render the Gallery component */}
      </main>
    </div>
  );
}

export default App;
