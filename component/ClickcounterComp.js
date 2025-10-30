import React, { Component } from 'react'

export default class ClickcounterComp extends Component {

     constructor(){
         super();
        this.state={
            count:0
        }
     }

     incrementbtn=()=>{
        this.setState({
                count:this.state.count+1
        })

     }
       
    render() {
        return (
            <div>
                <h1>This is click counter component</h1>
                <h1>Count:{this.state.count}</h1>
                <button type='button' onClick={()=>this.incrementbtn()}>Increment</button>
            </div>
        )
    }
}
