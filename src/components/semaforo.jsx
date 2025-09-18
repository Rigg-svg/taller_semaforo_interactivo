import { useState } from "react";

function TurnOn () {

    let [yellow, setYellow] = useState("")
    let [green, setGreen] = useState("")
    let [red, setRed] = useState("")

    const turnOnGreen = () => {
        if(!yellow || !red){
            setGreen('green')

            //turn off red and green

            setYellow('')
            setRed('')
        }
    }

     const turnOnYellow = () => {
        if (!green || !red){
            setYellow("yellow")

            //turn of green and red

            setGreen('')
            setRed('')
        }

    }

    const turnOnRed = () => {
        if (!green || !yellow){
            setRed("red")

            //turn of yellow and green

            setYellow('')
            setGreen('')
        }
    }

    return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      gap: "10px",   
      height: "100vh"
    }}>
        <button style={{ background : red}} onClick={turnOnRed}> RED</button>
        <button style={{ background : yellow}} onClick={turnOnYellow}> YELLOW</button>
        <button style={{ background : green}} onClick={turnOnGreen}>GREEN</button>
    </div>
  );
}

export default TurnOn;
