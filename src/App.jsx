import React from 'react'
import NavBar from '../src/pages/navBar'
import HeroSection from '../src/pages/heroSection'
import OurStory from './pages/ourStory'
import OurCollections from './pages/ourCollections'
import OurRoots from './pages/ourRoots'
import OurFoundation from './pages/ourFoundation'
import Leadership from './pages/leadership'
import Connect from './pages/connect'
import Footer from './pages/footer'



const App = () => {
  return (
    <div>
      <NavBar/>
      <HeroSection/>
      <OurStory/>
      <OurCollections/>
      <OurRoots/>
      <OurFoundation/>
      <Leadership/>
      <Connect/>
      <Footer/>
    </div>
  
  )
}

export default App