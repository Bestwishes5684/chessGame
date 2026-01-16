import React, { useEffect, useState } from 'react';
//import logo from './logo.svg';
import './App.css';
import BoardComponent from "./components/BoardComponent";
import { Board } from './Models/Board';
import { Colors } from './Models/Colors';
import { Player } from './Models/Player';
import LostFigures from './components/lostFigures';
import Timer from './components/Timer';

const App = ()=> {
  const[board,setBoard] = useState(new Board())
  const [whitePlayer,setWhitePlayer]=useState(new Player(Colors.WHITE))
  const [blackPlayer,setBlackPlayer]=useState(new Player(Colors.BlACK))
  const [currentPlayer,setCurentPlayer]=useState<Player| null>(null)
  useEffect(()=>{
    restart()
    setCurentPlayer(whitePlayer);
  }, [])



  function restart(){
    const newBoard=new Board();
    newBoard.initCells()
    newBoard.addFigures()
    setBoard(newBoard)
  }

  function swapPlayer(){
    setCurentPlayer(currentPlayer?.color===Colors.WHITE?blackPlayer:whitePlayer)
  }

  return (
   <div className="app">
    <Timer
    restart={restart}
    currentPlayer={currentPlayer}
    />
    <BoardComponent
    board={board}
    setBoard={setBoard}
    curentPlayer={currentPlayer}
    swapPlayer={swapPlayer}/>
     <div>
    <LostFigures 
    title={"Черные фигуры"} 
    figures={board.lostblackFigures}
   />
   </div>
     <div>
    <LostFigures 
    title={"Белые фигуры"} 
    figures={board.lostwhiteFigures}
   />
   </div>
   </div>
  
  
  
  );
}



export default App;
