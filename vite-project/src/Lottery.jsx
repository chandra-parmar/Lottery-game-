import { useState } from "react"
import './lottery.css'
import { genTicket, sum } from "./helper"



export default function Lottery()

{
    let [ticket ,setTicket] = useState(genTicket(3))
     let isWinning = sum(ticket) === 10


     let buyTicket =()=>{
        setTicket(genTicket(3))
     }

    return(
        <div>
             <h1>Lottery game</h1>
             <div className="ticket">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>
             </div>
             <br></br>

             <button onClick={buyTicket}>buy new ticket</button>

             <h3>{isWinning && "Congratualtions , you won!!"}</h3>
        </div>
    )
}
