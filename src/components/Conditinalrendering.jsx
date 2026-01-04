import React, { useState } from 'react'

function Conditinalrendering() {
    const [login, setLogin] = useState(true)
    return (
        <>
            {
                login ? <h2>Welcome priya</h2> : <button onClick={() => { setLogin(true) }} >Login</button>
                // login ? <p>Welcome User</p> : <p> login here</p>
            }
        </>
    )
}

export default Conditinalrendering
