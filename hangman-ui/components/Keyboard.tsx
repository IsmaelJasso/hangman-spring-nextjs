"use client"

interface KeyboardProps {
    onGuess: (letter: string) => void;
    guessedLetters: Set<string>;
    disabled: boolean;
}

export default function Keyboard({onGuess, guessedLetters, disabled}: KeyboardProps) {
    const alphabet = ['A','B','C','D','E','F','G','H','I','J',
        'K','L','M','N','Ñ','O','P','Q','R','S','T','U',
        'V','W','X','Y','Z'
    ];

    return (
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto mt-8">
            {alphabet.map((letter) => {
                const isGuessed = guessedLetters.has(letter);
                return (
                    <button
                        key={letter}
                        disabled={isGuessed || disabled}
                        onClick = {() => onGuess(letter)}
                        className ={`w-12 h-12 text-lg font-bold rounded border-2 transition-colors ${
                            isGuessed
                                ? 'bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-100'
                        }`}
                        >
                            {letter}
                        </button>
                );
            })}
        </div>
    );
}