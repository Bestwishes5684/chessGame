import { Cell } from "../Cell";
import { Figure, FigureNames } from "./Figure";
import { Colors } from "../Colors";
import Blacklogo from '../../assets/blackLogo/free-icon-queen-black.png'
import Whitelogo from '../../assets/whiteLogo/free-icon-queen-white.png'
export class Queen extends Figure{

    constructor(color:Colors,cell:Cell){
        super(color,cell);
        this.logo=color===Colors.BlACK?Blacklogo:Whitelogo;
        this.name=FigureNames.QUEEN;
    }

 canMove(target:Cell):boolean{
       if(!super.canMove(target)){
        return false
       }
       if(this.cell.isEmptyVertical(target)){
        return true;
       }
         if(this.cell.isEmptyHorizontal(target)){
        return true;
       }
          if(this.cell.isEmptyDiagonal(target)){
        return true;
       }
       return false;
    }
}