"use client"

import { useEffect,useState } from "react";


const Scoreboard = () => {
    console.log("Scoreboard rendering");

    let scoreOne = 0;
    let scoreTwo = 0;

    const [stateScoreOne, setStateScoreOne] = useState(0);
    const [stateScoreTwo, setStateScoreTwo] = useState(0);

    const handleClickOne = () => {
        scoreOne++;
        setStateScoreOne(stateScoreOne + 1);
         
        
    }

    useEffect(() => {
            
            console.log("Player one scored current score is now", scoreOne, "and stateScoreOne is now", stateScoreOne);
             
         }, [stateScoreOne]);

    const handleClickTwo = () => {
       scoreTwo++;
       setStateScoreTwo(stateScoreTwo + 1);

       


    }

     useEffect(() => {
       console.log("Player two score is now", scoreTwo, "and stateScoreTwo is now", stateScoreTwo);

       }, [stateScoreTwo]);




    const handleReset = () => {
        scoreOne = 0;
        scoreTwo = 0;
        setStateScoreOne(0);
        setStateScoreTwo(0);
        
       

    }

     useEffect(() => {

            console.log("Player one score is",scoreOne, "and stateScoreOne is now", stateScoreOne, "and Player two score is", scoreTwo, "and stateScoreTwo is now", stateScoreTwo, "Would you like to play again?");
    
        }, []);
    return (
        <div>
            <div className="flex gap-6 justify-center m-10 ">
            <p>Player 1: {scoreOne}</p>
            <p>State Score: {stateScoreOne}</p>
            <p>Player 2: {scoreTwo}</p>
            <p>State Score: {stateScoreTwo}</p>
            </div>
            <div className="flex gap-6 justify-center">
            <button className="border-4 border-orange-400" onClick={handleClickOne} >Player One</button>
            <button className="border-4 border-orange-400" onClick={handleClickTwo}>Player Two</button>
            <button className="border-4 border-orange-400" onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}


export default Scoreboard