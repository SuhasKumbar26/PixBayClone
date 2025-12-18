import PixbayContext from './PixbayContext'
import React, { useEffect, useState } from 'react'



function PixbayState(props) {

  const api_key = "53782389-3f3626c3df705c031ff451712";

  const [imageData, setImageData] = useState([])

  useEffect(() => {
    const FetchData = async () => {
      const res = await fetch(
        `https://pixabay.com/api/?key=${api_key}&q=india&image_type=photo&pretty=true&per_page=100`
      );

      const apiData = await res.json()
      setImageData(apiData.hits);
      console.log(apiData.hits);
    }
    FetchData();
  }, [])

  const catFunction = async (cat) => {
    const res = await fetch(
      `https://pixabay.com/api/?key=${api_key}&q=${encodeURIComponent(cat)}&image_type=photo&per_page=100`
    );

    const apiData = await res.json();
    setImageData(apiData.hits);
    console.log(apiData.hits);
  };




  return (
    <PixbayContext.Provider value={{ imageData, catFunction }}>
      {props.children}
    </PixbayContext.Provider>
  )
}

export default PixbayState