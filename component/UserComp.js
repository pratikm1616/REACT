import React from 'react'

//destructruing of props
// const UserComp=(props)=>{}

const UserComp = (props) => {
      if(props.user==='pratik'){
                throw Error('Not a error');
                
            }
            else{
                
            }
    return <div>user is : {props.user}</div>
}

export default UserComp
