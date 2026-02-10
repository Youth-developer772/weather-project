import "./detail.css"
function Detail({data,Name}){
    console.log(data)
     const {rh,h4res,uv,clouds,vis,lat,lon,sources,
        timezone,state_code,dewh4t,gust,ob_time,country_code,datetime}=data;    
    return(
        
        <div className={Name}>
                    <div className="details"><h3>Details Data</h3></div>
                    <div className="additionaldata">
                            <div><h4>Date:</h4><h4>{datetime}</h4> </div>
                            <div><h4>Visibility</h4> <h4>{vis}km</h4> </div>
                            <div><h4>pressure</h4> <h4>{h4res}mb</h4> </div>
                            <div><h4>UV Index</h4> <h4>{uv}</h4></div>
                            <div><h4>Latitude</h4> <h4>{lat}</h4></div>
                            <div><h4>Longitude</h4> <h4>{lon}</h4></div>
                            <div><h4>State code:</h4> <h4>{state_code}</h4> </div>
                            <div><h4>Cloud coverage:</h4><h4> {clouds}%</h4> </div>
                            <div><h4>Time Zone:</h4> <h4>{timezone}</h4> </div>
                            <div><h4>Relative Humidity:</h4> <h4>{rh}%</h4> </div>
                            <div><h4>Dew point:</h4> <h4>{dewh4t}°C</h4> </div>
                            <div><h4>widn gust:</h4> <h4> {gust}m/s</h4> </div>
                            <div><h4>Country Code: </h4><h4>{country_code}</h4> </div>
                            <div><h4>Observation time</h4> <h4>{new Date(ob_time + ' UTC').toLocaleTimeString("en-US",{hour:'2-digit',minute:'2-digit'})}</h4> </div>
                    </div>
                    
        </div>
    );
}
export default Detail;