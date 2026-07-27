import React from 'react';
import Navbar from './Navbar';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo">FreshNest</div>
      <Navbar />
    </header>
  );
};

export default Header;
