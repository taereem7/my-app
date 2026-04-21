import logo from './logo.svg'; import './App.css';

function App() {
  return (
    <div className="p-4">
      {/* Fixed: This heading is now correctly wrapped inside the container */}
      <h1 className="text-3xl font-bold text-blue-500 mb-4">
        Hello, Tailwind Works!
      </h1>
    </div>
  );
}

export default App;