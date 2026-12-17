import Header from "../Components/Header";
import User from "../Components/User";
import UserClass from "../Components/UserClass";

const About = () => {
    return (<>
        
        <div>
            <h1>About us Page</h1>
            <User name="John Doe Function based component" />

            <UserClass name={"John Doe Class based component"} location={"New York"} />
        </div>
    
    </>)
}

export default About;