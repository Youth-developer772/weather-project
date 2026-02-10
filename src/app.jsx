import { BrowserRouter,Routes,Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import "./main.css"
import Navbar from "./Navbar";
import  Setting from"./setting"
import Change from "./change";
import Detail from "./detail";




function App(){
    const [child,setchild]=useState("");
    const Senddatatoapp=(data)=>{
        setchild(data)
    }
   useEffect(()=>{
    console.log(child)
   },[child])
    return(
        <div className="container">
            <BrowserRouter>
            <Navbar />
            <Routes>
            <Route path="/" element={<Sidebar senddata={Senddatatoapp}/>} />
            <Route path="setting" element={<Setting />}/>
            <Route  path="feedback" element={<div>Feedback</div>}/>
            <Route path="about" element={<div>about developer</div>}/>
            <Route path="change" element={<div><Change /></div>}/>
            <Route path="documentation" element={<div>Docuemtation</div>}/>
            <Route path="detail" element={<div><Detail data={child} Name="additionaldatacontainer" /></div>} />
            {/* ဒီနေရာမှာ display.jsx ဆီကနေ dataကိုယူဖို့လိုတယ် */}
            </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;