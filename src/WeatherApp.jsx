import React, { useState } from 'react'
import axios from 'axios';
const WeatherApp = () => {
  const [data,setData]=useState({});
  const [location ,setLocation]=useState('');
  

  const apiKey='39e1d1e73737355ca64ef749f63e2bba';
  const url=`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  const searchLoaction=(e)=>{
    if(e.key==='Enter'){
        axios
        .get(url)
        .then((res)=>{
          setData(res.data);
          console.log(res.data);
        })
    }

  }
  const handleInputChange=(e)=>{
    setLocation(e.target.value);
  }

  const handleClick=()=>{
    searchLoaction({key:'Enter'});
    setLocation('');
  }
  return (
    <>
    <div className="app">
      <div className="container">
        <div className="search">
          <input type="text" placeholder='Enter city' onChange={handleInputChange} value={location}/>
          <button className='search-btn' onClick={()=>handleClick()}>search</button>
        </div>
        <div className="top">
          <div className="location">
            <p>{data.name}</p>
          </div>
          <div className="tem">
              <h1 >{data.main?.temp}°C</h1>
          </div>
          <div className="description">
            <p>{data.weather?.[0]?.description}</p>
          </div>
        </div>
          <div className="bottom">
            <div className="feels">
              <p className='bold'>{data.main?.feels_like}°C</p>
              <p>feels like</p>
            </div>
            <div className="humidity">
              <p className='bold'>{data.main?.humidity}%</p>
              <p>humidity</p>
            </div>
            <div className="wind">
              <p className='bold'>{data.wind?.speed} km/h</p>
              <p>wind speed</p>
            </div>
          </div>
      </div>
    </div>
    </>
  )
}

export default WeatherApp