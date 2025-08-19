import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TkLayout from './components/TkLayout';
import Home from './pages/Home';
import CreateTkButtonVariations from './pages/CreateTkButtonVariations';
import FigmaToCode from './pages/FigmaToCode';
import RefactorTkButton from './pages/RefactorTkButton';
import { LayoutProvider } from './context/LayoutContext';
import './i18n/i18n';
import './App.css';

function App() {
  return (
    <LayoutProvider>
      <Router>
        <div className="App">
          <TkLayout>
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create-tkbutton-variations" element={<CreateTkButtonVariations />} />
                <Route path="/refactor-tkbutton" element={<RefactorTkButton />} />
                <Route path="/figma-to-code" element={<FigmaToCode />} />
              </Routes>
            </main>
          </TkLayout>
        </div>
      </Router>
    </LayoutProvider>
  );
}

export default App;
