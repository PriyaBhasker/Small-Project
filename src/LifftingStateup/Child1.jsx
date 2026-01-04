import React from 'react'

function Child1({ count, setCount }) {
    return (
        <>
            <button onClick={() => { setCount(count + 1) }}>Increament</button>
        </>
    )
}

export default Child1
