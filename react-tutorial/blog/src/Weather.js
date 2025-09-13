import  './Weather.css'
function Weather(){
    const apiKey = "fe88ee237beeff23f080bd16892be7a1";
    const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=lucknow";
    const searchBox = document.querySelector(".search input");
    const searchBtn = document.querySelector(".search button")
    const weatherIcon = document.querySelector(".weather-icon")
 

    async function checkWeather(city){
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        var data = await response.json();
        console.log(data);
        
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = data.main.temp;
        document.querySelector(".humidity").innerHTML = data.main.humidity;
        document.querySelector(".wind").innerHTML = data.wind.speed;

        
    }

   
   

    return(
        <div className='container'>
        <div className='search'>
            <input type='text' placeholder='Enter city name...' spellCheck='false'/>
            <button>  </button>
        </div>

        <div className='weather'>
        <img src={'images/search.png'}/>
        <h1 className='temp'>22°C</h1>
        <h2 className='city'>Lucknow, uttar pradesh</h2>
        

        </div>
        <div className='details'>
            <div className='col'>
            <img src={'images/search.png'}/>
               <div className='humidity'>
                <p >50%</p>
                <p>Humidity</p>
               </div>
            </div>
            <div className='col'>
                <img src={'images/search.png'}/>
                <div className='wind'>
                    <p>10 km/h</p>
                    <p>Wind speed</p>
                </div>
            </div>
        </div>

        </div>
    )
}
export default Weather;