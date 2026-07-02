import { useState} from "react";


const HotelCard = ({hotel, removeHotel}) => {
    const {id, hotelName, description, image, source} = hotel;
    const [showMore, setShowMore] = useState(false);

return(
    <div>
        <div className = "container">
            <h2>{id} - {hotelName}</h2>
        </div>

        <div className = "container">
            <p>{showMore ? description : description.substring(0, 220) + "..."}
            <button onClick = {() => setShowMore(!showMore)}>
                {showMore ? "Show less" : "Show more"}
            </button>
            </p>
        </div>

        <div className='container'>
            <img src = {image} width="500px"/>
        </div>

        <div className='container'>
             <p>{source}</p>
        </div>

        <div className='container'>
            <button className='btn' onClick={() => removeHotel(id)}>Remove</button>
        </div>
    </div>
    
)
}

export default HotelCard;