import '../App.css'
import { useState } from 'react';

let board = [["","",""], ["","",""], ["","",""]]


function Square({value, onSquareClick}){

    return (
    <button className="square" onClick={onSquareClick}>
        {value}
    </button>
    );
}

function Board(){
    const [squares, setSquares] = useState(Array(9).fill(null));
    function handleClick({i}: {i: number}){
        const nextSquares = squares.slice();
        nextSquares[i] = "X";
        setSquares(nextSquares);
    }
    return (
        <>
        <div>
            <Square value={squares[0]} onSquareClick={handleClick(0)}/>
            <Square value={squares[1]} onSquareClick={handleClick(1)}/>
            <Square value={squares[2]} onSquareClick={handleClick(2)}/>
        </div>
        <div>
            <Square value={squares[3]} onSquareClick={handleClick(3)}/>
            <Square value={squares[4]} onSquareClick={handleClick(4)}/>
            <Square value={squares[5]} onSquareClick={handleClick(5)}/>
        </div>
        <div>
            <Square value={squares[6]} onSquareClick={handleClick(6)}/>
            <Square value={squares[7]} onSquareClick={handleClick(7)}/>
            <Square value={squares[8]} onSquareClick={handleClick(8)}/>
        </div>
        </>
    )
}
function Page1(){
    return (
        <div>
            {/* Game Board */}
            <h2 className="py-2">
                Tic Tac Toe
            </h2>
            <br/>
            
            <div>
                Current Player: {}
            </div>
            <Board></Board>
        </div>
    )
}

export default Page1;