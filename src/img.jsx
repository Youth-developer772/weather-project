import brokencloud from "./image/brokencloudcode803.png"
import clearsky from "./image/clearskycode800.png"
import code804 from "./image/fewcloudcode801.png"
import code200 from "./image/thunderstormwith lightrain200.png.png"
import code230 from "./image/Thunderstorm with light drizzlecode230.png.png"
import code300 from "./image/lightdrizzlecode300.png"
import code500 from "./image/light-raincode500.png"
import code502 from "./image/rainy-day.png"
import code521 from "./image/showerraincode521.png"
import code522 from "./image/heavyshowerraincode522.png"
import code600 from "./image/snowcode601.png"
import code610 from "./image/snowrianmixcode610.png"
import code611 from "./image/rainy-day.png"
import code621 from "./image/showerscode621.png"
import code700 from "./image/mistandsmokecode700.png"
import code801 from "./image/fewcloudcode801.png"
import code900 from "./image/snowflake.png"

function Backimg({imgdata}){
    


    
    return(
        <> 
            <div className="png">
                {[200,201,202].includes(imgdata)       && <img src={code200}/>}
                {[230,231,232,233].includes(imgdata)   && <img src={code230}/>}
                {[300,301,302].includes(imgdata)       && <img src={code300}/>}
                {[500,501].includes(imgdata)           && <img src={code500}/>}
                {[502,511,520].includes(imgdata)       && <img src={code502}/>}
                {imgdata==521                          && <img src={code521}/>}
                {imgdata==522                          && <img src={code522}/>}
                {[600,601,602].includes(imgdata)       && <img src={code600}/>}
                {[610].includes(imgdata)               && <img src={code610}/>}
                {[611,612].includes(imgdata)           && <img src={code611}/>}
                {[621,622,623].includes(imgdata)       && <img src={code621}/>}
                {[700,711,721,731,741,751].includes(imgdata)&& <img src={code700}/>}
                {[800].includes(imgdata)               && <img src={clearsky}/>}
                {[801,802].includes(imgdata)           && <img src={code801}/>}
                {[803].includes(imgdata)               && <img src={brokencloud}/>}
                {[804].includes(imgdata)               && <img src={code804}/>}
                {[900].includes(imgdata)               && <img src={code900}/>}
           </div>
        </>
    );
}

export default Backimg;