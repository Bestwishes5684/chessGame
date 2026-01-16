import { Cell } from "../Cell";
import { Figure, FigureNames } from "./Figure";
import { Colors } from "../Colors";
import Blacklogo from '../../assets/blackLogo/free-icon-bishop-Black.png'
import Whitelogo from '../../assets/whiteLogo/free-icon-bishop-White.png'
export class Bishop extends Figure{

    constructor(color:Colors,cell:Cell){
        super(color,cell);
        this.logo=color===Colors.BlACK?Blacklogo:Whitelogo;
        this.name=FigureNames.BISHOP;
    }

     canMove(target:Cell):boolean{
       if(!super.canMove(target)){
        return false
       }

       if (this.cell.isEmptyDiagonal(target))
       return true

       return false;
    }


}