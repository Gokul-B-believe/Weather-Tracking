import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState(new Date);
  const [text, setText] = useState(false);
  const [load, setLoad] = useState(false);
  //const [theme, setTheme] = useState("light");
  //const [loadclock, setLoadclock] = useState(false);
  const apiKey = '4ef19086916661a3318364a9e563125a';

  useEffect(() => {
    const valid = setInterval(() => {
      setTime(new Date)
    }, 1000)
    return () => {
      clearInterval(valid)
    }
  }, [])

  const handle = () => {
    const hours = time.getHours();
    const mints = time.getMinutes();
    const sec = time.getSeconds();
    //setLoadclock(true);
    return `${hours}: ${mints}: ${sec} `;
    //setLoadclock(false);

  }
  const date = () => {
    const da = time.getDate();
    const mon = time.getMonth();
    const ye = time.getFullYear();

    return `${da} /${mon}/${ye} `;
  }
  const details = async (e) => {
    e.preventDefault();
    if (city === '') {
      setText(true);
    }
    else {
      setText(false);
    }
    try {
      setLoad(true);

      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
      const data = await res.json();
      if (res.ok) {
        setWeather(data);
      }
      /* fetch(`https:/ / api.openweathermap.org / data / 2.5 / weather ? q = ${ city }& appid=${ apiKey }& units=metric`)
        .then(response => response.json())
        .then(data => {
          setWeather(data);
        });*/
    }
    catch (error) {
      setWeather(error);
    }

    finally {
      setLoad(false);
    }
  }

  const change = (e) => {
    setCity(e.target.value);
  }
  return (
    <>

      < div className='overAll'>
        <div className='head'>
          < div >
            <div className='clock'>
              <span> {handle()}</span>
              <br />
            </div>
            <div className='date'>
              <span>{date()}</span>
            </div>
          </div>
          <h2>WeatherApp</h2>
          <input
            type='text'
            value={city}
            onChange={change}
            placeholder='Weather.../'
            id='textt' />
          <br />
          <div className='alert'>{text && (<span className='alert'>⚠️ Enter the city Name</span>
          )}</div>
          <br />
          < button onClick={details}> <b>Search</b></button>
        </div >
        {load ? <Skeleton className='page' /> : (weather && (
          <div className='pages' style={{ marginTop: '50px' }} >
            <div className='innerpage'>
              <h2>{weather.name}</h2>
              <hr />
              <p><b>{weather.weather[0].description}</b></p>
              <p><b>Temperature: {weather.main.temp} °C</b></p>
              <p><b>Humidity: {weather.main.humidity} %</b></p>
              <p><b>Wind Speed: {weather.wind.speed} m /s</b></p>
            </div>
          </div>
        ))}
      </div >

    </>

  )
}

export default App;