import React, { useContext } from 'react';
import PixbayContext from '../context/PixbayContext';

function NavBar() {
  const { catFunction } = useContext(PixbayContext);

  const categories = [
    "backgrounds",
    "fashion",
    "success",
    "nature",
    "education",
    "feelings",
    "health",
    "Music"
  ];

  return (
    <div className="container text-center">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => catFunction(cat)}
          className="btn m-2 btn-outline-primary text-capitalize"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default NavBar;
