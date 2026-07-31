"use client"

import { useEffect, useState } from "react";
import { fetchRandomWord, Word } from "@/lib/api";
import Keyboard from '../components/Keyboard'; 
import HangmanFigure from "@/components/HumanFigure";

export default function Hangman(){
  const[currentWord, setCurrentWord] = useState< Word | null>(null);
  const[guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const[mistakes, setMistakes] = useState<number>(0);
  const[loading, setLoading] = useState<boolean>(true);
  const[error,setError] = useState<string | null>(null);
  const[debugStatus, setDebugStatus] = useState<string>("Starting fetch...");

  const MAX_MISTAKES = 6;

  //This will handle the guessing logic with the keyboard
  const handleGuess = (letter: string) => {
    //If the letter was already guessed or if the game is over then it wont allow for another guess
    if(guessedLetters.has(letter) || isGameOver) return;

    //This will add every guessed letter into a set to allow the function to know what has already been used
    const newGuessedLetters = new Set(guessedLetters);
    newGuessedLetters.add(letter);
    setGuessedLetters(newGuessedLetters);

    // This will mark the mistakes meaning if a letter is not in the word then it will increase the count
    if(currentWord && !currentWord.spanishWord.includes(letter)){
      setMistakes((prev) => prev + 1);
    }
  };

  const isLoser = mistakes >= MAX_MISTAKES;
  const isWinner = currentWord
    ? currentWord.spanishWord.split("").every((letter) => guessedLetters.has(letter))
    : false;
  const isGameOver = isWinner || isLoser;

  //We will get a new word when starting a new game 
  const startNewGame = async () => {
    setLoading(true);
    setError(null);
    setGuessedLetters(new Set());
    setMistakes(0);
    setDebugStatus("Starting fetch,,,");

    try{
      setDebugStatus("Calling fetchRandomWord()");
      const wordData = await fetchRandomWord();
      setDebugStatus(`Recieved data: ${JSON.stringify(wordData)}`);
      if(!wordData || !wordData.spanishWord){
        throw new Error(`Invalid Json recieved: ${JSON.stringify(wordData)}`)
      }
      console.log("Fetched word successfully:", wordData);
      setCurrentWord(wordData);
      setDebugStatus("Successful");
    }catch (err:any){
      setDebugStatus(`FAILED at step: ${debugStatus}`);
      console.error("Game load error:", err);
      setError(err.message || "Failed to load word from server.");
    } finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    startNewGame();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-xl font-bold mb-4">Loading new word...</p>
        <div className="bg-gray-100 border p-4 rounded text-left font-mono text-xs max-w-sm w-full text-blue-700">
          <p className="font-bold border-b pb-1 mb-1">PHONE DEBUG LOG:</p>
          <p>{debugStatus}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-xl font-bold text-red-600 mb-2">Error Loading Game</p>
        <div className="bg-red-50 border border-red-300 p-4 rounded text-left font-mono text-xs max-w-sm w-full text-red-800 mb-4 break-words">
          <p className="font-bold border-b border-red-300 pb-1 mb-1">PHONE ERROR LOG:</p>
          <p>{error}</p>
          <p className="mt-2 text-[10px] text-gray-500">Last status: {debugStatus}</p>
        </div>
        <button
          onClick={startNewGame}
          className="px-6 py-2 bg-blue-600 text-white rounded font-bold"
        >
          Retry Fetch
        </button>
      </div>
    );
  }

  //This will show the underscores for whatever letter has not been revealed yet
  const renderWordDisplay = () => {
    if(!currentWord) return "";
    return currentWord.spanishWord
      .split("")
      .map((letter) => (guessedLetters.has(letter) ? letter : "_"))
      .join(" ");
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 font-sans">
      <h1 className="text-3xl font-bold mb-2">Ahorcado</h1>
      <p className="text-sm text-gray-500 mb-2">Categoria: {currentWord?.category}</p>

      {/* Visual */}
      <HangmanFigure mistakes={mistakes}/>

      {/* Word Display & Win/Loss */}
      <div className = "h-9 mb-1">
        {isWinner && (
          <p className="text-1xl font-bold text-green-600">¡Ganaste!</p>
        )}
        {isLoser && (
          <p className="text-1xl font-bold text-red-600">¡Perdiste!</p>
        )}
        </div>

      <div className="text-2xl font-mono tracking-widest mt-2 mb-2">
        {isLoser && currentWord
          ? currentWord.spanishWord.split("").join(" ")
          : renderWordDisplay()}
      </div>

      {/*Game Stats*/}
      <p className="mb-2">
        Errores: <span className="font-bold">{mistakes}</span> / {MAX_MISTAKES}
      </p>

      {/*Action Buttons */}
      <div className="mb-8">
        <Keyboard 
          onGuess={handleGuess} 
          guessedLetters={guessedLetters} 
          disabled={isGameOver}
        />
      </div>


      <button
        onClick={startNewGame}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Nueva Palabra
          </button>
      </main>
  )

};
