import { Cell } from "../Cell";
import { Figure, FigureNames } from "./Figure";
import { Colors } from "../Colors";
import Blacklogo from '../../assets/blackLogo/free-icon-knight-black.png'
import Whitelogo from '../../assets/whiteLogo/free-icon-knight-white.png'
export class Knight extends Figure{

    constructor(color:Colors,cell:Cell){
        super(color,cell);
        this.logo=color===Colors.BlACK?Blacklogo:Whitelogo;
        this.name=FigureNames.KNIGHT;
    }

 canMove(target:Cell):boolean{
       if(!super.canMove(target)){
        return false
       }
         const dx =Math.abs(this.cell.x-target.x)
         const dy= Math.abs(this.cell.y-target.y)

         return (dx===1 && dy===2) || (dx===2 && dy===1)
      
    }
}