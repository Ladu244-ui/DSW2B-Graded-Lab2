import React from 'react';


const ProfileCard = ({ image, name, title, bio }) => {
  return (
    <div className="profile-card">
      
      <div className="profile-image-container">
        <img 
          src={image} 
          alt={`Profile picture of ${name}`} 
          className="profile-image"
        />
      </div>
      
     
      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <h4 className="profile-title">{title}</h4>
        <p className="profile-bio">{bio}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
