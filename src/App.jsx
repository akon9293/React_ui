import React from 'react'



const App = () => {

  // function btnClick(){
  //   console.log("button is clicked");
    
  // }
  // function inchage(){
  //   console.log("typing,,,");
    
  // }
  return (
    <div>
      {/* <h1>hello, Mohib</h1>
      <button className='m-12 p-12 border-2' onClick={btnClick}>click me</button>
      <input className='m-12 p-12 border-2' onChange={inchage} type="text" placeholder='enter your text' /> */}
    
      <input className='m-12 p-12 border-2' 
      
      onChange={function(elem){
        console.log(elem.target.value);
      }}
      
      type="text" p
      
      laceholder='enter your text' /> 
    
    </div>
  )
}

export default App