import React, { useState } from 'react'
import Child1 from './Child1'
import Child2 from './Child2'

function Parent() {
    const [count, setCount] = useState(0)
    return (
        <>
            <Child1 count={count} setCount={setCount} />
            <Child2 count={count} />
        </>
    )
}

export default Parent
