import "./forecast.css"
function Forecast({Forecastdata}){
    // if (Forecastdata==undefined){
    //     return <h1>Loading----</h1>
    // }
    console.log(Forecastdata)
   if(Forecastdata){
    return(
        <>
        <div className="forecastcard">
            {Forecastdata.data.map((data,id)=>{
                const {app_max_temp,app_min_temp,clouds,valid_date,weather,pop,wind_spd,wind_cdir_full}=data;
                const img=`https://www.weatherbit.io/static/img/icons/${weather.icon}.png`
                return(
                    <div key={id} className="forecastdata">
                        <h3>{new Date(valid_date).toLocaleDateString("en-US",{weekday:"short"})}({valid_date})</h3>
                        <img src={img} alt="today weather condition" />
                        <p>{weather.description}</p><span>{id+1}</span>
                        <h4>Rain Change-💧{pop}%</h4>
                        <h4>Wind Speed {(wind_spd*3.6).toFixed(1)}mph</h4>
                        <h4>Temperature {app_min_temp}-{app_max_temp}</h4>
                        
                    </div>
                );
            })}
        </div>
        </>
    )};
}

export default Forecast;