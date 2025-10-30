import React from 'react'
import car from '../Shared/image/bmw.jpg'

const MyimagesComp = () => {
    return (
        <div>
            <h2>This is MyimageComp</h2>
            <img src={car} alt='car' height="200px" width='300px'/>
        </div>
    )
}

export default MyimagesComp
