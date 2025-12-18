import React, { useContext } from 'react'
import PixbayContext from '../context/PixbayContext';


function Images() {
   const { imageData } = useContext(PixbayContext);

   return (
      <div className='container my-5'>
         <div className="flexC">
            {imageData.map(img => (
               <div key={img.id}>
                  <div className="item">
                     <img
                        src={img.largeImageURL}
                        alt={img.tags}
                     />
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
}

export default Images