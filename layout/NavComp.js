import React from 'react'
import { Link } from 'react-router-dom'

const NavComp = () => {
    return (
        <div>
            <h2>This is nav comp</h2>
            <Link to="productdash">productdash</Link><br/>
            <Link to="list">List</Link><br/>
            <Link to="clickcount">ClickCount</Link><br/>
        </div>
    )
}

export default NavComp
