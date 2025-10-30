import React, { Component } from 'react'
import HocComp from './HocComp';

class HovercounterComp extends Component {

    render() {
        return (
            <div>
                <h1>This is Hover counter comp</h1>
                                <h1>Count:{this.props.count}</h1>

                            <button type='button' className='btn btn-warning' onMouseEnter={()=>this.props.incrementCount()}>Increment</button>
                            {/* <button type='button' className='btn btn-secondary' onMouseEnter={()=>this.hoverFundec()}>Decrement</button> */}


            </div>
        )
    }
}

export default HocComp(HovercounterComp) 
