const _boardContainer = document.getElementById('board_id');
const _boardContainerWin = document.getElementById('board_id_win');
const _reset = document.getElementById('resetBtn');

let tictacMatrix = [['','',''],['','',''],['','','']];
let player = true;
let win = false;

let contDelay = 0;
const delay = 150;

function updateBlock(block,symbol){
    block.textContent = symbol;
    block.disabled=true;
}
function check(){
    for(let i = 0;i<3;i++){
        if (win) return;
        checkColumns(i);
        if (win) return;
        checkRows(i);
    }
    if (win) return;
    checkDiagonalOne();
    if (win) return;
    checkDiagonalTwo();
}

function checkColumns(i){
    const a = tictacMatrix[0][i];
    const b = tictacMatrix[1][i];
    const c = tictacMatrix[2][i];
    if(a && a === b && b === c){
        assignUpper(a,[[0,i],[1,i],[2,i]]);
    };
}

function assignUpper (letter, coords){
    coords.forEach(([row,col])=>{
        tictacMatrix[row][col]=letter.toUpperCase();
    })
    win = true;
    winBoard();
}
function checkRows(i){
    const a = tictacMatrix[i][0];
    const b = tictacMatrix[i][1];
    const c = tictacMatrix[i][2];
    if(a && a === b && b === c){
        assignUpper(a,[[i,0],[i,1],[i,2]]);  
    };
}
function checkDiagonalOne(){
    const a = tictacMatrix[0][0];
    const b = tictacMatrix[1][1];
    const c = tictacMatrix[2][2];
    if(a && a === b && b === c){
        assignUpper(a,[[0,0],[1,1],[2,2]]);
    };
}
function checkDiagonalTwo(){
    const a = tictacMatrix[0][2];
    const b = tictacMatrix[1][1];
    const c = tictacMatrix[2][0];
    if(a && a === b && b === c){
        assignUpper(a,[[0,2],[1,1],[2,0]]);
    };
}

function winBoard(){
    _boardContainer.querySelectorAll('button').forEach(btn => {
        btn.disabled = true;
    });
        tictacMatrix.forEach(arr =>{
            arr.forEach((item,idx) =>{
                const winBlock = document.createElement('button');
                winBlock.className = 'element';
                winBlock.textContent = item;
                winBlock.classList.toggle('win',item==='O' || item==='X');
                winBlock.classList.toggle('lose', item==='o' || item==='x');
                setTimeout(()=>{
                    _boardContainerWin.appendChild(winBlock);
                },contDelay*delay);
                contDelay++;                
            })
        })
}

function gameInit(){
    tictacMatrix.forEach(arr =>{
        arr.forEach((item,idx) =>{
            const block = document.createElement('button');
            block.className = 'element';        
            block.addEventListener('click',()=>{
                if (player){
                    arr[idx] = 'o';
                    updateBlock(block,arr[idx]);
                    check();
                }else{
                    arr[idx] = 'x';
                    updateBlock(block,arr[idx]);
                    check();
                }
                player = !player;
                block.classList.toggle('alt',player);

            })
        _boardContainer.appendChild(block);
        });
    });   
}

function resetValues (){
    _boardContainer.innerHTML = '';
    _boardContainerWin.innerHTML = '';
    tictacMatrix = [['','',''],['','',''],['','','']];
    player = true;
    win = false;
    contDelay = 0;    
}
_reset.addEventListener('click',()=>{
    resetValues();
    gameInit();
})
gameInit();