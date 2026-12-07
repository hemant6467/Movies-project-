import React, { useState } from 'react'



function Header() {
  let [value,setvalue]=useState(0);

let count=0;
function increase(){
// count++;
setvalue(value+1);
}

function decrease(){
// count--;
setvalue(value-1);
}

  return (
    <div> <h1>counter</h1>
        <button onClick={increase}>+</button>
       <p>{value}</p>
        <button onClick={decrease}>-</button>
    </div>
  )
}

export default Header