// import React from 'react';
// import Child from './Child';

// function Parent() {
//   function getdata(data) {
//     console.log("data from child:", data);
//   }

//   return (
//     <>
//       <h3>Parent Component</h3>
//       <Child sendata={getdata} />
//     </>
//   );
// }

// export default Parent;


// --------------------------------------------------------------------------------------------------


import React, { useState } from 'react'
import Child from './Child'

function Parent() {
    const[mess, setMess] = useState("")
    
    function handlechild(data){
           setMess(data)
    }
  return (
    <>
      <h3>Message from child: <strong>{mess}</strong></h3>
      <Child send={handlechild}/>
    </>
  )
}

export default Parent
