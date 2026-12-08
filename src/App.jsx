import { useState } from "react";
import "./App.css"
function App(){

  const [text , setText] = useState("");
  const [textCase , setTextCase] = useState("");

  const handelChange = (event) =>{
    const inputValue = event.target.value
    setText(inputValue)
  }
  return (
      <div className="main-container">
        <h1 className="heading">TextCase Convertor</h1>
        <input className="input" type="text" placeholder="Write Somthing..."  onChange={handelChange}/>
        <div className="btn-Container">
          <button className="upper" onClick={() => setTextCase("Uppercase")}>Upper Case</button>
          <button className="lower" onClick={() => setTextCase("Lowercase")}>Lower Case</button>
          <button className="original" onClick={() => setTextCase("none")}>Original Case</button>
        </div>
        Result:
        <p className="result" style={{textTransform : textCase}}>{text}</p>
      </div>
  )
}
export default App 