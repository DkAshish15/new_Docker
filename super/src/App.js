import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1 className="App-title">React Playground 🎨</h1>
        <p className="App-description">
          Your journey into modern web development starts here. <br />
          Edit <code>src/App.js</code> and watch the magic unfold.
        </p>
        <div className="App-buttons">
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            🚀 Learn React
          </a>
          <a
            className="App-link"
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
            target="_blank"
            rel="noopener noreferrer"
          >
            📚 Master JavaScript
          </a>
        </div>
      </header>
      <main className="App-main">
        <p>✨ Build. Test. Deploy. Repeat. ✨</p>
      </main>
      <footer className="App-footer">
        <small>Made with ❤️ and React</small>
      </footer>
    </div>
  );
}

export default App;