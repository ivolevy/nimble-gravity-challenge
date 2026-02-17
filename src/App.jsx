import JobList from './components/JobList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nimble Gravity Challenge</h1>
      </header>
      <main>
        <JobList />
      </main>
    </div>
  );
}

export default App;
