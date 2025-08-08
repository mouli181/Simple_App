import { Link } from "react-router-dom";
import "../css/home.css"
import Parent from "./parent";
import logo from "../assets/insta.png"

function Home(){
    return (
        <div className="main">
            <h1>Hello from Home</h1>
            <Link to={"/login"} className="links">Login page</Link> <br /><br />
            <Link to={"/reg"} className="links">Register page</Link> <br /><br />
            <Parent />
            <img src={logo} alt="" height={"100px"} width={"100px"} />
        </div>
    );
}

export default Home