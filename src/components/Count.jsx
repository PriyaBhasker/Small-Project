import React, { useState } from 'react'

function Count() {
    let [count, setCount] = useState(0)

    function inc() {
        setCount(c => c + 1)
    }
    function dec() {
        if (count > 0) {
            setCount(c => c - 1)
        }
    }
    return (
        <>
            <div className='flex'>
                <button onClick={dec}>Decreament</button>
                <h3>Counter : {count}</h3>
                <button onClick={inc}>Increament</button>
            </div>
        </>
    )
}

export default Count
