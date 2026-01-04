import React, { useState } from 'react'

function Controll() {
    const [name, setName] = useState("")
    const [pass, setPass] = useState("")
    return (
        <>
            <label ><p>Name:{name}</p></label>
            <br />
            <input onChange={(e) => setName(e.target.value)} />
            <label>Password: {pass}</label><br />
            <input onChange={(e) => setPass(e.target.value)} />
        </>
    )
}

export default Controll
