// this is the class based component code 
import React from 'react'

class UserClass extends React.Component{
    constructor(props){
        super(props)
        this.state = {
            count: 0,
            count2:2,
        }
        
    }


    render() {
        const {location} = this.props // Destructuring props
        const {count2} = this.state // Destructure 

    return <>
        <div className="User-card">
            <h1>Count: {this.state.count}</h1>
            <h1>Count2: {count2}</h1>
            <h1>Name: {this.props.name}</h1> {/* Without Destructuring props */}
            <h2>Location: {location}</h2> {/* Destructuring props */}
            <h3>Contact us: @chaubey_1409</h3>
        </div>
    </>
    }

}

export default UserClass;