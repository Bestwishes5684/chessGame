import React, { FunctionComponent, useEffect, useState } from "react";
import { Board } from "../Models/Board";
import CellComponent from "./CellComponent";
import { Cell } from "../Models/Cell";
import { Player } from "../Models/Player";



interface BoardProps{
    board: Board;
    setBoard: (board:Board)=>void;
    curentPlayer:Player | null
    swapPlayer:()=>void;
}



const BoardComponent:FunctionComponent<BoardProps>= ({board, setBoard,curentPlayer,swapPlayer})=>{
    const [selectedCell,setSecetedCell]=useState<Cell | null>(null)
    
    function click(cell: Cell){
    if(selectedCell&&selectedCell!==cell && selectedCell.figure?.canMove(cell)){
    selectedCell.moveFigure(cell);
    swapPlayer()
    setSecetedCell(null);
    }
          else{
            if(cell.figure?.color===curentPlayer?.color){
            setSecetedCell(cell);
            }
           
        }
    
    }

    useEffect(()=>{
        highlightCells()
    },[selectedCell])

    function highlightCells(){
        board.highlightCells(selectedCell)
        updateBord()
    }

    function updateBord(){
        const newBoard= board.getCopybord()
        setBoard(newBoard)
    }
    
    return(
        <div>
        <h3>Текущий игрок {curentPlayer?.color}</h3>
        <div className="board">
            {board.cells.map((row,index)=>
            <React.Fragment key={index}>
                {row.map(cell=>
                    <CellComponent
                        click={click}
                        cell={cell}
                        key={cell.id}
                        selected = {cell.x===selectedCell?.x && cell.y === selectedCell?.y}
                      
                    />
                 )}
            </React.Fragment>
            )}
        </div>
        </div>
    );
};

export default BoardComponent;