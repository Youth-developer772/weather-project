import developerpng from "./image/developer.jpg";
import "./Profile.css";


function Profile(){
    return(
        <>
            <div>
                <button className="developer_button" title="About Developer">
                    <img src={developerpng} alt="about developer"/>
                </button>
                <button><SettingsIcon /></button>
            </div>
        </>
    );
}

export default Profile;