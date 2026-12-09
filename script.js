
function gameBoard(){
    const board = new Array(9);

    const checkWin = function (idx,incr){
        
        let check=false;
        end=idx + (incr*2);
        if(board[idx]==board[idx+incr] && board[idx+incr] == board[end]){
            check=true
        }
        return check;

    }
    const markTile = function(idx,player){
        if(board[idx]== undefined){
            board[idx] = player.mark;
            return true
            
        }
        return false
    }
    const clearBoard= function(){
        board.fill(undefined);
    }
    const checkFull= function(){
        return !board.includes(undefined);
    }
    const getBoard = function(){
        
        console.log(board[0],board[1],board[2])
        console.log("\n")
        console.log(board[3],board[4],board[5])
        console.log("\n")
        console.log(board[6],board[7],board[8])

    }

    return {checkWin,checkFull,markTile,clearBoard,getBoard}

    
}
function Player(mark){
    this.mark = mark
    this.winCount=0
    this.draws=0
    this.addWin = function (){this.winCount++}
    this.addDraw = function (){this.draws++}

}

function GameController(){
    const player1 = new Player("X");
    const player2 = new Player("O");
    const board = new gameBoard();
    let playerturn = 2;

    const StartRound = function (p1,p2){
        board.clearBoard();
        board.getBoard();
        let roundWon = false;
        while(roundWon === false){
            let currentPlayer = changePlayer();
            let idx = chooseTile();
            let validTile = board.markTile(idx,currentPlayer)
            
            while(validTile ==false){
                idx = chooseTile("The Tile is Already Choosen Choose a new One hehe")
                validTile = board.markTile(idx,currentPlayer)
   
            }
            let currentRow = Math.floor(idx/3);
            
            let currentColumn=idx - (3*currentRow);
            
            console.log(`index is ${idx} row ${currentRow} column${currentColumn}`)
            currentRow *=3;

            let rowCheck = board.checkWin(currentRow,1);
            let columnCheck = board.checkWin(currentColumn,3);
            let leftDiagonalCheck=false;
            let rightDiagonalCheck=false;

            if(idx%2==0){
                if(idx==4){
                    
                    leftDiagonalCheck = board.checkWin(0,4);
                    
                    rightDiagonalCheck = board.checkWin(2,2);
                }
                else if(idx%4==0){
                    
                    leftDiagonalCheck = board.checkWin(0,4);
                }
                else{
                    
                    rightDiagonalCheck = board.checkWin(2,2); 
                }

            
            roundWon = compareWins(rowCheck,columnCheck,leftDiagonalCheck,rightDiagonalCheck);
            
            }
            if(roundWon ==true){
                updatePlayer(currentPlayer)
            }
            if (board.checkFull==true){
                roundWon = true;
            }
            board.getBoard();
            
        }

    }
    function updatePlayer(curr){
        curr.addWin()
    }
    function chooseTile(pre=""){
        let chosenTile = Number(prompt(`${pre} choose a tile 0-9`));
        return Number(chosenTile)
    }
    function changePlayer(){
        if(playerturn===1){
            playerturn =2;
            return player2;
            
        }
        playerturn =1;
        return player1 ;
    }
    function compareWins(row,col,ldiag,rdiag){
        return row|| col|| ldiag||rdiag;
    }
    
    return{StartRound}
}
const GC = new GameController();
GC.StartRound();
