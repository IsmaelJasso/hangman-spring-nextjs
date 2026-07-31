package config;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import com.ismael.hangman.Word;
import com.ismael.hangman.WordRepository;

// @Component tells Spring to wire this up automatically. 
// CommandLineRunner just means "run this as soon as the app starts."
@Component
public class DataLoader implements CommandLineRunner {

    // Our connection to the MySQL database.
    private final WordRepository wordRepository;
    
    // Spring handles injecting the repository for us here.
    public DataLoader(WordRepository wordRepository) {
        this.wordRepository = wordRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Don't add words if they're already in there. Nobody wants duplicates!
        if (wordRepository.count() == 0) {
            System.out.println("Database is empty. Loading words from text file...");
            
            // Grab our text file from the resources folder.
            ClassPathResource resource = new ClassPathResource("SpanishWords.txt");
            
            // We'll stash the valid words here and save them all at once later.
            List<Word> validWords = new ArrayList<>();
            
            // Reading the file (the try block makes sure it closes properly when we're done).
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(resource.getInputStream()))) {
                String line;
                
                // Go through the file line by line.
                while ((line = reader.readLine()) != null) {
                    // Clean up any weird spaces.
                    String trimmedLine = line.trim();
                    
                    // Skip blank lines so we don't break anything.
                    if (trimmedLine.isEmpty()) continue;

                    // Split the string at the comma (e.g., "MANZANA,Comida" -> "MANZANA" and "Comida").
                    String[] parts = trimmedLine.split(",");
                    
                    // The actual word is the first part.
                    String wordText = parts[0].trim();
                    
                    // Grab the category if it's there, otherwise just call it "general".
                    String categoryText = (parts.length > 1) ? parts[1].trim() : "general";
                    
                    // Keep the game fair: only save words that are 5 to 8 characters long.
                    if (wordText.length() >= 5 && wordText.length() <= 8) {
                        
                        // Build the Word object.
                        Word word = new Word();
                        
                        // Force uppercase so the game's guessing logic is straightforward.
                        word.setSpanishWord(wordText.toUpperCase());
                        word.setCategory(categoryText);
                        
                        // Toss it in the list.
                        validWords.add(word);
                    }
                }
                
                // Bulk save everything to MySQL. Way faster than saving one by one.
                wordRepository.saveAll(validWords);
                
                System.out.println("Successfully loaded " + validWords.size() + " clean words into the database!");
                
            } catch (Exception e) {
                // Just in case the file is missing or something goes wrong.
                System.err.println("Error loading words file: " + e.getMessage());
            }
        } else {
            // Looks like we already have words, so just skip this whole process.
            System.out.println("Words already in database.");
        }
    }
}