import { LOGO } from "../utils/constants"
import { useState } from "react"
import { Link } from "react-router-dom"





const Header = () => {

  const [btnName, setbtnName] = useState("login")

  // let btnName = "login"
  return (<>
  <div className="header">
    <div className="logo-container">
      <img className="logo" src={LOGO} alt="logo" />
    </div>
    <div className="nav-items">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/contact">Contact Us</Link>
        </li>
        <li>
          <Link to="/about">About Us</Link>
        </li>
        <li>
          <Link to="/cart">🛒Cart</Link>
        </li>
        <li className="login-btn" onClick={() =>
          btnName === "login" ? setbtnName("logout") : setbtnName("login") 
          }>
          {btnName}
        </li>
      </ul>

    </div>
  </div>
  </>)
}

export default Header;