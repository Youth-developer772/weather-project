import { useState } from "react";
import { Link } from "react-router-dom";
import SettingsIcon from '@mui/icons-material/Settings';
import Menu from "@mui/icons-material/Menu"
import Feedback from "@mui/icons-material/Feedback"
import ChangeApi from "@mui/icons-material/ChangeCircle"
import Documentation from"@mui/icons-material/AutoStories"
import Developer from "@mui/icons-material/Person"
import Home from "@mui/icons-material/Home"
import Detail from "@mui/icons-material/Details"
import "./nav.css"

function Navbar(){
    const [menucondition,setmenucondition]=useState(false);
    function Menufunction(){
     if (!menucondition){
      setmenucondition(true)
     }else{
      setmenucondition(false)
     }
  }
    return(
    <>
    <button className="menu" onClick={Menufunction}><Menu /></button>
    <div className="menucontent" style={{left: menucondition ? "0%":"-50%"}}>
        <div><Link to="/"><button><Home /><p>Home</p></button></Link></div>
        <div><Link to="setting"><button><SettingsIcon /><p>Setting</p></button></Link></div>
        <div><Link to="feedback"><button><Feedback /><p>Feedback</p></button></Link></div>
        <div><Link to="about"><button><Developer />About Developer</button></Link></div>
        <div><Link to="change"><button><ChangeApi/><p>Change Api</p></button></Link></div>
        <div><Link to="documentation"><button><Documentation /><p>Documentation</p></button></Link></div>
        <div className="detail"><Link to="detail"><button><Detail /><p>Deatils</p></button></Link></div>
    </div>
    </>
    
    );
}
export default Navbar;