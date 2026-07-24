import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="container">
      <header className="header">Header</header>
      <aside className="left-aside">Left Aside</aside>
      <section className="banner">Banner</section>
      <main className="main">
        <h3>Main Content</h3>
        <p>Width: {width}px, Height: {height}px</p>
      </main>
      <section className="low-content">Low Content</section>
      <aside className="right-aside">Right Aside</aside>
      <footer className="footer">Footer</footer>
    </div>
  )
}

export default App