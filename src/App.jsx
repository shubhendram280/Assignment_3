import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import { useState, useEffect } from "react";

function App() {
  const [blocks, setBlocks] = useState(() => {
    const saved = localStorage.getItem("blocks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("blocks", JSON.stringify(blocks));
  }, [blocks]);

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all blocks?")) {
      setBlocks([]);
    }
  };

  return (
    <>
      <header className="bg-gradient-primary text-white py-4 shadow-sm sticky-top">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="h3 mb-1">
                <i className="bi bi-layers me-2"></i>
                Dynamic Content Builder
              </h1>
              <p className="mb-0 opacity-75">
                Build your personal content page with drag-and-drop
              </p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <button
                className="btn btn-outline-light btn-sm"
                onClick={clearAll}
              >
                <i className="bi bi-trash me-1"></i>
                Clear All
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container-fluid py-4">
        <div className="row g-4" style={{ minHeight: "calc(100vh - 180px)" }}>
          <div className="col-lg-3 col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body bg-dark text-white p-4">
                <Sidebar blocks={blocks} setBlocks={setBlocks} />
              </div>
            </div>
          </div>

          <div className="col-lg-9 col-md-8">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body bg-light p-4">
                <Canvas blocks={blocks} setBlocks={setBlocks} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <div className="container">
          <p className="mb-0 small opacity-75">
            © 2026 Dynamic Content Builder | Built with React & Bootstrap
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;