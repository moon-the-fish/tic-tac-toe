
function gameBoard(){
    const board = new Array(9);

    const checkWin = function (idx,incr){  
       
        
        let check=false;
        end =idx + (incr*2);
       
        if(board[idx]==board[idx+incr] && board[idx+incr] == board[end]){
            check=true
        }
        return check;

    }
    const markTile = function(idx,playermark){
        if(board[idx]== undefined){
            board[idx] = playermark;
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
   

    return {checkWin,checkFull,markTile,clearBoard}

    
}
function Player(mark){
    this.mark = mark
    this.winCount=0
    this.addWin = function (){this.winCount++}
    this.getWins = function(){return this.winCount}
    this.reset = function(){this.winCount=0};

}

function GameController(){
    const player1 = new Player("X");
    const player2 = new Player("O");
    const board = new gameBoard();
    let playerturn = 1;
    let roundCount=0;
    let roundOngoing=false;
    let draws = 0;
    let win = 0

    function startGame(){
        player1.reset();
        player2.reset();
        newRound();  
    }
    function selectTile(idx){
        let validTile = board.markTile(idx,getPlayerMark());
        return validTile;

    }
    function endRound(){
        roundOngoing=false;
        if(win===0){
            draws++
        }

    }

    function PlayTurn (idx){
        console.log("inside play turn ")
        let roundWon = false; 
        let currentRow = Math.floor(idx/3);
        let currentColumn=idx - (3*currentRow);       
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
        }

        roundWon = compareWins(rowCheck,columnCheck,leftDiagonalCheck,rightDiagonalCheck);
        console.log(`round won is ${roundWon}`)
        
        if(roundWon ===true){
            win = 1;
            getCurrentPlayer().addWin();
        }
        if (board.checkFull()==true){
            roundWon = true;
        } 
        return roundWon
  
    }
   
   
    function compareWins(row,col,ldiag,rdiag){
        return row|| col|| ldiag||rdiag;
    } 
    function getPlayerMark(){
         if(playerturn===1){    
            return player1.mark;  
        } 
        return player2.mark ;

    }
     function changePlayer(){
        if(playerturn===1){
            playerturn =2;
            return player2;
            
        }
        playerturn =1;
        return player1 ;
    }
    function getCurrentPlayer(){
          if(playerturn===1){    
            return player1;  
        } 
        return player2 ;

    }
    function getendInfo(){
        
        return [player1.getWins(),player2.getWins(),draws]
    }
    function newRound(){
        board.clearBoard();
        playerturn=1;
        roundCount++;
        roundOngoing = true;
    }
    
    
    return{getendInfo,endRound,startGame,selectTile,getPlayerMark,changePlayer,PlayTurn,newRound}
}

function Connector(){
    const game = new GameController();
    const screen = new ScreenController();
    let gameOngoing = false;
    let roundOngoing = false;

    function tileClicked(e){
        let tile = e.target.id;
        if(roundOngoing===true){
            if(game.selectTile(tile)){
                screen.placeMark(game.getPlayerMark(),tile)
                let checkEnd = game.PlayTurn(tile);
                console.log(`check end is ${checkEnd}`)
                if (checkEnd){
                    roundOngoing=false;
                    game.endRound();
                    displayWin();
                    
                }
                else{
                game.changePlayer();}
                
            }

        }

    }
    function displayWin(){
        let results = game.getendInfo();
        let winner= undefined;
        if(results[0]>results[1]){
            winner = "player 1"
        }
        else if (results[1]>results[0]){
             winner = "player 2";
        }
        else{
            winner = "No winner"
        }
        screen.roundOver(winner,results[2]);

    }
   
    function newGame(){
        if (gameOngoing ==false || roundOngoing===false){
            gameOngoing = true;
            roundOngoing = true;
            screen.newGame();
            game.startGame();
        }

    }
    function newRound(){
        if(roundOngoing==false && gameOngoing==true){
            roundOngoing=true;
            screen.newRound();
            game.newRound();
        }

    }
    return{tileClicked,newGame,newRound}
}

function ScreenController(){
  
    function clearTiles (){
        const list = document.querySelectorAll(".tile");
       for(tile of list){
        tile.textContent=""
       }
       

    }
    function newGame(){
        clearTiles();
        alert("new game starting");

    }
    function placeMark(mark,id){
        const div = document.getElementById(`${id}`);  
        div.textContent=mark;
    }
    function roundOver(winner,draws){
        alert(`Winner: ${winner} Draws: ${draws}`)
    }
    function newRound(){
        clearTiles();
        alert("Starting a new Round")
    }
    
    return{newGame,placeMark,roundOver,newRound}
}



const controller = new Connector()

const tiles = document.querySelectorAll(".tile");
    tiles.forEach((tile)=>{
    tile.addEventListener('click',controller.tileClicked)
    });

const newGameBtn = document.getElementById("new-game");
newGameBtn.addEventListener("click",controller.newGame)
const newRoundBtn = document.getElementById("new-round");
newRoundBtn.addEventListener("click",controller.newRound)



