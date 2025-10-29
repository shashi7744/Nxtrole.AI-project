import { useState } from 'react'

import './App.css'
import Header from './componenets/Header'
import Hero from './componenets/Hero'
import Features from './componenets/Features'
import About from './componenets/About'
import Contact from './componenets/Contact'
import Footer from './componenets/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=''>
    <Header />
    <Hero />
    <Features />
    <About />
    <Contact />
    <Footer />
    </div>
  )
}

export default App
