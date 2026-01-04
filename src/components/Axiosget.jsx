import React, { useEffect, useState } from 'react'
import axios from "axios";
function Axiosget() {
    const [user, setUser] = useState([])
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(res => setUser(res.data))
            .catch(err => console.log(err))
    }, [])
    return (
        <>
            {
                user.map((val, i) => (
                    <ul key={i}>
                        <li>{val.name}</li>
                        <li>{val.email}</li>
                        <li><p>Address</p>
                            <p>{val.address.street}</p>
                            <p>{val.address.city}</p>
                            <p>{val.address.pincode}</p>
                        </li>
                        <li>{val.username}</li>
                    </ul>
                ))
            }
        </>
    )
}

export default Axiosget
