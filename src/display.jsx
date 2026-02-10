import "./display.css"
import Detail from "./detail";
import Backimg from "./img";
import Locationicon from '@mui/icons-material/LocationOn';
import { useEffect, useState } from "react";

function Display({Datatoshow}){
    const [width,setwidth]=useState(window.innerWidth);
    useEffect(()=>{
    const handlewidth=()=>{
    setwidth(window.innerWidth)
    }
    window.addEventListener("resize",handlewidth)
    return ()=>{window.removeEventListener('resize',handlewidth)}
   },[]);
    
   
    if(Datatoshow){
        const {app_temp,aqi,weather,temp,city_name,wind_spd,
        wind_cdir_full,rh,pres,uv,clouds,vis,lat,lon,sources,
        timezone,state_code,dewpt,gust,ob_time,country_code,datetime}=Datatoshow;    
    
    return(
        <>
            <div className="card">

                <div className="location">
                    <Locationicon className="locationicon"/>
                    <p className="cityname">{city_name}</p>
                </div>

                <div className="imgdes">
                    <div className="iconstatus">
                        <Backimg className="png" imgdata={weather.code}/>    
                        <h2>{app_temp}°C</h2>
                    </div>
                    <p className="weatherdescription">{weather.description}</p>
                </div>

                <div className="datades">
                    <div className="aqi">
                    <h3 style={{margin:"3px",padding:0}}>Air Quality-{aqi}</h3>
                    {
                        (()=>{
                            switch (true){
                                case aqi <=50:
                                    return(<p style={{color:"green"}}>Health Level-good</p>)
                                    break;
                                case aqi <= 100:
                                    return(<p style={{color:"yellow"}}>Health level-Moderate</p>)
                                    break;
                                case aqi <=150:
                                    return <p style={{color:"orange"}}>Unhealthy for Sensitive Groups</p>
                                    break;
                                case aqi <=200:
                                    return <p style={{color:'red'}}>Health level-Unhealthy</p>
                                    break;
                                case aqi <=300:
                                    return<p style={{color:"violet"}}>Health level-Very Unhealthy</p>
                                    break;
                                case aqi <=500:
                                    return <p style={{color:"brown"}}>Health level-Hazardous</p>
                            }
                        })()
                    }
                    </div>

                    <div className="temperature">
                    <h1 style={{padding:'3px',margin:0}}>{temp}°C</h1> 
                    <p style={{padding:'2px',margin:0}}>{app_temp}(feels like)</p>
                    </div>

                    <div className="windcard">
                        <h3 style={{margin:"3px",padding:0}}>Wind Speed-{(wind_spd*3.6).toFixed(1)}mph</h3>
                        {
                            (()=>{
                                switch (true){
                                    case wind_spd < 0.2:
                                        return<h5>calm</h5>
                                        break;
                                    case wind_spd <1.5:
                                        return<h5>Light Air</h5>
                                    case wind_spd <3.3:
                                        return<h5>Light Breeze</h5>
                                        break;
                                    case wind_spd <5.4:
                                        return<h5>Gentle Breeze</h5>
                                        break;
                                    case wind_spd <7.9:
                                        return <h5>Moderate Breeze</h5>
                                        break;
                                    case wind_spd <10.7:
                                        return<h6>Fresh Breeze</h6>
                                        break;
                                    case wind_spd <13.8:
                                        return <h5>Strong Air</h5>
                                        break;
                                    case wind_spd <17.1:
                                        return <h5>Near Gale</h5>
                                        break;
                                    case wind_spd <20.7:
                                        return <h5>Gale</h5>
                                        break;
                                    case wind_spd <24.4:
                                        return <h5>Strong Gale</h5>
                                        break;
                                    case wind_spd <32.6:
                                        return <h5>Violent Storm</h5>
                                        break;
                                    case wind_spd >=32.7:
                                        return <h5>Hurricane Force</h5>
                                        break;
                                    default:
                                        return<h6>unknow</h6>
                                        break;
                                        
                                }
                            })()
                        }
                        <h4>Wind Direction-<br></br><p>{wind_cdir_full}</p></h4>
                    </div>
                </div>
                {console.log(Datatoshow)}
                {width > 620 && <Detail data={Datatoshow} Name="additionaldatacontainer" />}
               
            </div>
        </>
    );
    }else{
        return(<div><h2>Loading.......</h2></div>);
    }
}
export default Display

// temp: Temperature (default Celsius).app_temp: Apparent ("Feels-Like") temperature, which accounts for humidity and wind speed.rh: Relative Humidity (percentage).dewpt: Dew Point temperature.wind_spd: Wind Speed (default meters/second).wind_dir: Wind Direction in degrees.max_wind_spd: Maximum Wind Gust speed.precip: Accumulated liquid equivalent precipitation (mm/hr).snow: Accumulated snowfall (mm/hr).slp: Sea Level Pressure (millibars/hPa).pres: Pressure (millibars/hPa).clouds: Cloud coverage (percentage).uv: UV Index, measuring the intensity of solar radiation on a scale of 0 to +11.solar_rad: Estimated solar radiation (\(W/m^{2}\)).ghi / dhi / dni: Global/Diffuse/Direct Horizontal Irradiance (\(W/m^{2}\)).vis: Visibility (km).weather: An object containing code, icon, and description of current weather conditions (e.g., "Light Rain").aqi: Air Quality Index (US EPA standard).elev_angle: Solar elevation angle. 2. Forecast Data Points (16-Day & Hourly) timestamp: Time of observation/forecast (UTC).pop: Probability of Precipitation (percentage).max_temp / min_temp: Daily maximum/minimum temperature.snow_depth: Current snow depth.uv: Maximum UV index for the day. 3. Historical Data Points date: Date of the historical record.max_temp / min_temp: Daily max/min temperatures.precip / snow: Total daily accumulation.ghi / dni / dhi: Accumulated solar radiatio

// temp: Temperature (default Celsius).app_temp: Apparent ("Feels-Like") temperature, which accounts for humidity and wind speed.rh: Relative Humidity (percentage).dewpt: Dew Point temperature.wind_spd: Wind Speed (default meters/second).wind_dir: Wind Direction in degrees.max_wind_spd: Maximum Wind Gust speed.precip: Accumulated liquid equivalent precipitation (mm/hr).snow: Accumulated snowfall (mm/hr).slp: Sea Level Pressure (millibars/hPa).pres: Pressure (millibars/hPa).clouds: Cloud coverage (percentage).uv: UV Index, measuring the intensity of solar radiation on a scale of 0 to +11.solar_rad: Estimated solar radiation (\(W/m^{2}\)).ghi / dhi / dni: Global/Diffuse/Direct Horizontal Irradiance (\(W/m^{2}\)).vis: Visibility (km).weather: An object containing code, icon, and description of current weather conditions (e.g., "Light Rain").aqi: Air Quality Index (US EPA standard).elev_angle: Solar elevation angle. 2. Forecast Data Points (16-Day & Hourly) timestamp: Time of observation/forecast (UTC).pop: Probability of Precipitation (percentage).max_temp / min_temp: Daily maximum/minimum temperature.snow_depth: Current snow depth.uv: Maximum UV index for the day. 3. Historical Data Points date: Date of the historical record.max_temp / min_temp: Daily max/min temperatures.precip / snow: Total daily accumulation.ghi / dni / dhi: Accumulated solar radiation. 


