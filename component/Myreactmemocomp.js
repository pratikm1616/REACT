import React from 'react'

const Myreactmemocomp = (props) => {
    console.log("My React memo   comp")
    return (
        <div>
            <h2>This is my react memo comp</h2>
          <p>Name :{props.name}</p>  
        </div>
    )
}

export default React.memo( Myreactmemocomp)
