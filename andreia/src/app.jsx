import React from 'react';
import Header from './components/Header';
import SobreMim from './components/SobreMim';
import Projetos from './components/Projetos';
import Contato from './components/Contato';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <SobreMim />
      <Projetos />
      <Contato />
      <Footer />
    </div>
  );
}

export default App;