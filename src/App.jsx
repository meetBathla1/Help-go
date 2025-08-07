import React from 'react'
import Login from './screen/Login'
// import './App.css'
// import Piet from './component/piet'
// import 'bootstrap/dist/css/bootstrap.min.css'
// import Card from './component/Card'
// function App() {
//   const students = [{
//     name: "sonu",
//     title: "this is title 1",
//     desc: "this is desc"
//   },
//   {
//     name: "geet",
//     title: "this is title 2",
//     desc: "this is desc"
//   },
//   {
//     name: "anshi",
//     title: "this is title 3",
//     desc: "this is desc"
//   },
//   {
//     name: "meet",
//     title: "this is title 4",
//     desc: "this is desc"
//   }
//   ]

//   return (
//     <>
//       {/* <h1 class name="box">hello anshi here</h1>
//       <br></br> */}
//       {/* <Welcome/> */}
//       {/* <Piet name="meet" age="20"/>
//       <Piet name="gauri" age="20"/>
//       <Piet name="monti" age="30"/> */}
//       {/* <div className="container">
//           <h1 className='bg-primary text-light p-4 text-center'>hello piet</h1>
//         </div> */}

//       <div className="row">
//       {students.map((item, index)=>{
//         return(  <div className="col" key={index}>
//           <Card name={item.name} title={item.title} desc = {item.desc} />
//         </div>
//         )
//       })}
//       </div>

//     </>
//   )
// }

// const Welcome=()=>{
//   return <h1>hello</h1>
//   }



function App() {
  return (
    <div>
      <Login/>
    </div>
  );
}






export default App