import { useState } from "react";

export default function Game(){
    const [digits, setDigits] = useState({"digit1":0,"digit2":0,"digit3":0});
    const [result,setResult] = useState("");
    function genTicket(){
        setDigits({
            digit1:Math.floor(Math.random()*9)+1,
            digit2:Math.floor(Math.random()*9)+1,
            digit3:Math.floor(Math.random()*9)+1
        })
        setResult("");
    }

    function getResult(){
        const total = digits["digit1"]+digits["digit2"] + digits["digit3"];
        if(total >= 15){
            setResult("You Win!");
        }else{
            setResult("You lose!")
        }
    };

    return(
        <div>
            <h3>{digits["digit1"]}{digits["digit2"]}{digits["digit3"]}</h3>
            <h2>{result}</h2>
            <button onClick={genTicket}>Generate Ticket</button>
            <button onClick={getResult}>Get Result</button>
        </div>
    )
}