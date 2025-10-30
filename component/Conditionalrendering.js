import React, { Component } from 'react'

export default class Conditionalrendering extends Component {

    constructor(props){
        super(props);
        this.state={
            isCon:true
        }
    }
    render() {
    //     let msg=""
    //     //use if else
    //         if(this.state.isCon){
    //             msg= "Admin login"
    //          }
    //          else{
    //             msg="user login"
    // }
    // return <h2>{msg}</h2>

    // return(!this.state.isCon)? <h2>Admin login</h2>:<h2>User login</h2>

return this.state.isCon && <h2>Admin login</h2>
}}
