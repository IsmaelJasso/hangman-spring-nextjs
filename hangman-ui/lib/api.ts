// The word entity from our program returns JSON format 
export interface Word {
    id: number;
    spanishWord: string;
    category: string;
}

/**
 * This will get the random word that the program gets from the Spring Boot REST API
 */
export async function fetchRandomWord(): Promise<Word> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
        const response = await fetch("api/words/random", {
            cache: "no-store",
            headers: {
                "Pragma": "no-cache",
                "Cache-Control": "no-cache"
            },
            signal: controller.signal, // Attach the abort signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Failed to fetch random word. Status: ${response.status}`);
        }

        const text = await response.text();
        if (!text) {
            throw new Error("Backend returned an empty response body!");
        }

        return JSON.parse(text);    
    } catch (error: any) {
        clearTimeout(timeoutId);
        if (error.name === "AbortError") {
            throw new Error("Connection timed out after 5 seconds. Check Wi-Fi or firewall settings.");
        }
        throw error;
    }
}