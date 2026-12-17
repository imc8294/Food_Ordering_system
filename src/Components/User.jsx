import { useState } from "react";

const User = (props) => {

    const [Count] = useState(0)
    const [Count2] = useState(2)

    return <>
    <div className="User-card">
        <h1>Count: {Count}</h1>
        <h1>Count2: {Count2}</h1>
        <h1>Name: {props.name}</h1>
        <h2>Location: Bihar</h2>
        <h3>Contact us: @chaubey_1409</h3>
    </div>
    </>
}

export default User;