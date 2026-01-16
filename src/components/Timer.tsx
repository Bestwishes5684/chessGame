import { FunctionComponent, useEffect, useRef, useState } from "react";
import { Player } from "../Models/Player";
import { Colors } from "../Models/Colors";

interface TimerProps{
    currentPlayer:Player|null;
    restart:()=>void;
}


const Timer:FunctionComponent<TimerProps>=({currentPlayer,restart})=>{
    const[blackTime, setblackTime]=useState(300)
    const[whiteTime, setwhiteTime]=useState(300)
    const timer = useRef<null | ReturnType<typeof setInterval>>(null)

    useEffect(()=>{
        startTimer()
    },[currentPlayer])


    function startTimer(){
        if(timer.current){
            clearInterval(timer.current)
        }
        const callblack=currentPlayer?.color===Colors.WHITE?decrementWhiteTimer:decrementBlackTimer
        timer.current=setInterval(callblack,1000)
    }
    function decrementBlackTimer(){
        setblackTime(prev=>prev-1)
    }
    function decrementWhiteTimer(){
        setwhiteTime(prev=>prev-1)


    }

    const handleRestart=()=>{
        setwhiteTime(300)
        setblackTime(300)
        restart()
    }

    return(
        <div>
            <div>
                <button onClick={handleRestart}>Restart Game</button>
            </div>
            <h2>Черные - {blackTime}</h2>
            <h2>Белые - {whiteTime}</h2>
        </div>
    )
}

export default Timer;