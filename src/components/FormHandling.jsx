import React, { useState } from 'react'

function FormHandling() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [pass, setPass] = useState("")

    function handleSubmit(e) {
        e.preventDefault();
        console.log(email)
        console.log(name)
        console.log(pass)
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <label >Name</label>
                <input onChange={(e) => setName(e.target.value)} /> <br />
                <label>Email</label>
                <input onChange={(e) => setEmail(e.target.value)} /><br />
                <label>Password</label>
                <input onChange={(e) => setPass(e.target.value)} /><br />
                <button type='submit'>Submit</button>
            </form>
        </>
    )
}

export default FormHandling
