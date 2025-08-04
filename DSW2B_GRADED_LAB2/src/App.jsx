import React from 'react'
import './App.css'
import ProfileCard from './components/ProfileCard'

function App() {
  
  return (
    <div className="app-container">
      <div className="profile-cards-wrapper">
       
        <ProfileCard
          name="ELS STAKIO"
          title="Philosopher"
          bio="Contact: emma@techteam.com"
          image="./src/assets/image.png"
        />

       
        <ProfileCard
          name="Alex Rodriguez"
          title="BIT Student"
          bio="Contact: alex@techteam.com"
          image="https://randomuser.me/api/portraits/men/32.jpg"
        />

        
      </div>
    </div>
  )
}

export default App
