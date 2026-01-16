import { Cell } from "../Cell";
import { Figure, FigureNames } from "./Figure";
import { Colors } from "../Colors";
import Blacklogo from '../../assets/blackLogo/free-icon-pawn-black.png'
import Whitelogo from '../../assets/whiteLogo/free-icon-pawn-white.png'
export class Pawn extends Figure{

    isFirstsStep: boolean=true;

    constructor(color:Colors,cell:Cell){
        super(color,cell);
        this.logo=color===Colors.BlACK?Blacklogo:Whitelogo;
        this.name=FigureNames.PAWN;
    }

    canMove(target:Cell):boolean{
       if(!super.canMove(target)){
        return false
       }
       const direction =this.cell.figure?.color===Colors.BlACK?1:-1
       const firstStepDireaction =this.cell.figure?.color===Colors.BlACK?2:-2
       
       if((target.y === this.cell.y+direction || this.isFirstsStep
       && (target.y === this.cell.y +firstStepDireaction))
       && target.x==this.cell.x
       && this.cell.board.getCell(target.x, target.y).isEmpty()){
          return true
       }

       if (target.y===this.cell.y+direction
        && (target.x ===this.cell.x +1|| target.x===this.cell.x-1)
        && this.cell.isEnemy(target)) {
            return true
        }

       return false
     
    }

    moveFigure(target: Cell): void {
        super.moveFigure(target);
        this.isFirstsStep=false
    }

}