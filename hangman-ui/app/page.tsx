"use client"

import { useEffect, useState } from "react";
import { fetchRandomWord, Word } from "@/lib/api";
import Keyboard from '../components/Keyboard'; 

export default function Hangman(){
  const[currentWord, setCurrentWord] = useState< Word | null>(null);
  const[guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const[mistakes, setMistakes] = useState<number>(0);
  const[loading, setLoading] = useState<boolean>(true);
  const[error,setError] = useState<string | null>(null);

  const MAX_MISTAKES = 6;

  //This will handle the guessing logic with the keyboard
  const handleGuess = (letter: string) => {
    //If the letter was already guessed or if the game is over then it wont allow for another guess
    if(guessedLetters.has(letter) || mistakes >= MAX_MISTAKES) return;

    //This will add every guessed letter into a set to allow the function to know what has already been used
    const newGuessedLetters = new Set(guessedLetters);
    newGuessedLetters.add(letter);
    setGuessedLetters(newGuessedLetters);

    // This will mark the mistakes meaning if a letter is not in the word then it will increase the count
    if(currentWord && !currentWord.spanishWord.includes(letter)){
      setMistakes((prev) => prev + 1);
    }
  };

  //We will get a new word when starting a new game 
  const startNewGame = async () => {
    setLoading(true);
    setError(null);
    setGuessedLetters(new Set());
    setMistakes(0);

    try{
      const wordData = await fetchRandomWord();
      setCurrentWord(wordData);
    }catch (err){
      setError("Could not connect to the Hangman API. Make sure Spring Boot is running.");
      console.error(err);
    } finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    startNewGame();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading new word</div>
  if (error) return <div className = "p-8 text-center text-red-500">{error}</div>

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
      <h1 className="text-4xl font-bold mb-4">Ahorcado en Español</h1>
      <p className="text-sm text-gray-500 mb-6">Category: {currentWord?.category}</p>

      {/* Word Display */}
      <div className="text-3xl font-mono tracking-widest my-6">
        {renderWordDisplay()}
      </div>

      {/*Game Stats*/}
      <p className="mb-4">
        Mistakes: <span className="font-bold">{mistakes}</span> / {MAX_MISTAKES}
      </p>

      {/*Action Buttons */}
      <div className="mb-8">
        <Keyboard 
          onGuess={handleGuess} 
          guessedLetters={guessedLetters} 
        />
      </div>


      <button
        onClick={startNewGame}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          New Word
          </button>
      </main>
  )

};
