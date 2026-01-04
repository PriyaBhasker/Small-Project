import React, { useEffect, useState } from 'react'

function FetchApi() {
    const [user, setUser] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setUser(data))

    }, [])
    return (
        <>
            {
                user.map((val) => (
                    <ul key={val.id}>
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

export default FetchApi
