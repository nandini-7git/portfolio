import React from 'react';
import profilePic from '../assets/nandini.jpg'; 

function Header() {
  return (
    <div className="header">
      
      <img 
        src={profilePic} 
        alt="profile" 
        className="profile-photo"
      />


      <h1>NANDINI PENMETSA</h1>

      <p className="subtitle">
        Student | Web Developer | Learner
      </p>

      <p className="intro">
        Welcome to my portfolio - A Glimpse into my journey of learning, growth, and turning ideas into impactful work. 
        

      </p>
    </div>
  );
}

export default Header;