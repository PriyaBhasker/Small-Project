import React from 'react'

function ConditionalList() {
    const items = ['Apple', "Banana", "Mango"]
    return (
        <>
            <ul>
                {
                    items.map((item, index) => (
                        <li key={index}>
                            {item}
                        </li>
                    ))
                }
            </ul>
        </>
    )
}

export default ConditionalList
