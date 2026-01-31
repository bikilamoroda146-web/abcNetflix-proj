import React from 'react';
import Header from './components/Header/Header';
import Home from './Pages/Home/Home'
import Footer from './Footer/Footer';
import './App.css';

function App() {
    return ( 
    <div className = "app">
        <Header />
        <Home />
        <Footer />
        </div>
    );
}

export default App;