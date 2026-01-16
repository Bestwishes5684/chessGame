import { Cell } from "./Cell";
import { Colors } from "./Colors";
import { Bishop } from "./Figures/Bishop";
import { Figure } from "./Figures/Figure";
import { king } from "./Figures/King";
import { Knight } from "./Figures/Knight";
import { Pawn } from "./Figures/Pawn";
import { Queen } from "./Figures/Queen";
import { Rook } from "./Figures/Rook";

export class Board {

    cells:Cell[][]=[]
    lostblackFigures:Figure[]=[]
    lostwhiteFigures:Figure[]=[]

    public initCells(){
        for(let i=0; i<8; i++){
            const row:Cell[]=[]
            for(let j=0; j<8;j++){
                if ((i+j) %2 !==0){
                    row.push(new Cell(this, j, i, Colors.BlACK,null))
                }
                else{
                    row.push(new Cell(this, j, i, Colors.WHITE,null))
                }

            }
            this.cells.push(row);
        }
        
    }


    public getCell(x:number,y:number){
        return this.cells[y][x]
    }


    private addBishops(){
        new Bishop(Colors.BlACK, this.getCell(2,0))
        new Bishop(Colors.BlACK,this.getCell(5,0))
        new Bishop(Colors.WHITE, this.getCell(2,7))
        new Bishop(Colors.WHITE,this.getCell(5,7))
    }

    private addKings(){
        new king(Colors.BlACK, this.getCell(4,0))
        new king(Colors.WHITE,this.getCell(4,7))
    }

    private addKnights(){
        new Knight(Colors.BlACK, this.getCell(1,0))
        new Knight(Colors.BlACK,this.getCell(6,0))
        new Knight(Colors.WHITE, this.getCell(1,7))
        new Knight(Colors.WHITE,this.getCell(6,7))
    }

    private addPawns(){
          for(let i=0; i<8; i++){
            new Pawn(Colors.BlACK, this.getCell(i,1))
            new Pawn(Colors.WHITE,this.getCell(i,6))
        }
    }

    private addQuenns(){
        new Queen(Colors.BlACK, this.getCell(3,0))
        new Queen(Colors.WHITE,this.getCell(3,7))
    }

    private addRooks(){
        new Rook(Colors.BlACK, this.getCell(0,0))
        new Rook(Colors.BlACK,this.getCell(7,0))
        new Rook(Colors.WHITE, this.getCell(0,7))
        new Rook(Colors.WHITE,this.getCell(7,7))
    }

    public getCopybord():Board{
        const newBoard=new Board();
        newBoard.cells=this.cells;
        newBoard.lostwhiteFigures=this.lostwhiteFigures
        newBoard.lostblackFigures=this.lostblackFigures
        return newBoard;
    }

    public highlightCells(selectedCell:Cell|null){
        for (let i=0; i<this.cells.length;i++){
            const row=this.cells[i];
        for(let j=0; j<row.length;j++){
          const target=row[j];  
          target.available=!!selectedCell?.figure?.canMove(target)
        }
    }
    }

    public addFigures(){
        this.addPawns()
        this.addBishops()
        this.addKings()
        this.addKnights()
        this.addRooks()
        this.addQuenns()
    }
}