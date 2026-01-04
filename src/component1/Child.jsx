// import React from 'react';

// function Child({ sendata }) {
//   let message = "Hello from Child";

//   return (
//     <>
//       <h2>Child Component</h2>
//       <button onClick={(e) => sendata(message)}>
//         Send to Parent
//       </button>
//     </>
//   );
// }

// export default Child;

// -------------------------------------------------------------

import React from 'react'

function Child({ send }) {
    return (
        <>
            <input type="text" placeholder='Write a Message....' onChange={(e) => { send(e.target.value) }} />
        </>
    )
}

export default Child


