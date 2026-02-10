import { useState,useEffect,useRef,useContext } from "react";
import "./App.css";
import "./sidebar.css";
import Display from "./display";
import Forecast from "./forecast";
import"./sidebar.css";

function Sidebar ({senddata}){
const [city,setcity]=useState("yangon");
const [weatherdata,setweatherdata]=useState();
const [forecastdata,setforecastdata]=useState();
const [code,setcode]=useState();
const inputRef=useRef()


  const url12345=`https://api.weatherbit.io/v2.0/current?city=${city}&key=e6afd94926d94e288146bf869fc2bf17`;
  const url = `https://api.weatherbit.io/v2.0/forecast/daily?city=${city}&key=e6afd94926d94e288146bf869fc2bf17&days=7`;
  const securl=`https://api.weatherbit.io/v2.0/forecast/daily?city=${city}&key=1f9f5183bdfd43088e7c8b2442500038`;
  const secrul12345=`https://api.weatherbit.io/v2.0/forecast/daily?city=${city}&key=1f9f5183bdfd43088e7c8b2442500038&days=7`
  async function Getdata(){
    try{
      let [res1,res2]=await Promise.all([fetch(url12345),fetch(url)]);
      console.log(res1.status)
      console.log(res2.status)
      if (res1.status===429 || res2.status===429){
        let [res1,res2]=await Promise.all([fetch(securl),fetch(secrul12345)]);
        let [userdata,userdata1]= await Promise.all([res1.json(),res2.json()]);
        console.log("second url is active now")
        return [userdata,userdata1];
      }
      let [userdata,userdata1]= await Promise.all([res1.json(),res2.json()]);
      return [userdata,userdata1];
    } catch (error){
        return undefined;
    }
  }

useEffect(()=>{ 
async function fetchdata() {
  const data= await Getdata();
  if (data){
    setweatherdata(data[0].data[0])
    setforecastdata(data[1])
    console.log(data[1])
  }
  
}
fetchdata();

},[city])
useEffect(()=>{
  if(weatherdata){
    senddata(weatherdata)
  }
},[weatherdata])

  function CityName(){
    setcity(inputRef.current.value);
    inputRef.current.value="";
  }
 
const option=["Yangon","Mandalay","Sittwe"]

  return (  /*main return*/
    <>
  <div className="sideBarcontainer">
    <div className="inputbox">
      <input type="search"
       placeholder="Type city name"
       ref={inputRef}
       list="city-list"
       />

       <datalist id="city-list">
        {option.map((item,id)=>{
          return (
            <option key={id}>{item}</option>
          );
        })}
       </datalist>

      
      <button onClick={CityName}>Search</button>
    </div>
  </div>
  <div>
    
    <Display Datatoshow={weatherdata}/> 
    <Forecast Forecastdata={forecastdata} />
  </div>    
      
    </>
  );
}

export default Sidebar;