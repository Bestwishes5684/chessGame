import { Cell } from "../Cell";
import { Figure, FigureNames } from "./Figure";
import { Colors } from "../Colors";
import Blacklogo from '../../assets/blackLogo/free-icon-chess-rook-black.png'
import Whitelogo from '../../assets/whiteLogo/free-icon-chess-rook-white.png'
export class Rook extends Figure{

    constructor(color:Colors,cell:Cell){
        super(color,cell);
        this.logo=color===Colors.BlACK?Blacklogo:Whitelogo;
        this.name=FigureNames.ROOK;
    }
 canMove(target:Cell):boolean{
       if(!super.canMove(target)){
        return false
       }

       if(this.cell.isEmptyVertical(target))
       return true

       if(this.cell.isEmptyHorizontal(target))
        return true

       return false
    }

}