import { useState } from 'react';
import { data } from './Data';
import './App.css';
import HotelCard from './HotelCard';

function App() {

  const [hotels, setHotels] = useState(data);

  const removeHotel = (id) => {
    let newHotels = hotels.filter((hotel) => hotel.id !== id);
    setHotels(newHotels);
  }

  return(
  <div>
    <div className='container'>
      <h1>NYC TOP {hotels.length} HOTELS</h1>
    </div>

  {hotels.map((hotel => (
      <HotelCard
      key = {hotel.id}
      hotel={hotel}
      removeHotel={removeHotel}
      />
    
  )))}
  </div>
  )

}

export default App;
