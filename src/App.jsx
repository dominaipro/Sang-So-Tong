import React from 'react';
import './App.css';
import Header from './components/Header';
import Stories from './components/Stories';
import Feed from './components/Feed';
import BottomNav from './components/BottomNav';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Stories />
        <Feed />
      </main>
      <BottomNav />
    </div>
  );
}

export default App;
