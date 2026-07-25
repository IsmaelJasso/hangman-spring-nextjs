// The word entity from our program returns JSON format 
export interface Word{
    id: number;
    spanishWord: string;
    category: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

/**
 * This will get the random word that the program gets from the Spring Boot REST API
 */
export async function fetchRandomWord(): Promise<Word> {
    const response = await fetch(`${API_BASE_URL}/words/random`, {
        cache: "no-store", //This will prevent the Next.js/browser from caching random word calls
    });
    
    if(!response.ok){
        throw new Error(`Failed to fetch random word. Status: ${response.status}`);
    }
    return response.json();
}