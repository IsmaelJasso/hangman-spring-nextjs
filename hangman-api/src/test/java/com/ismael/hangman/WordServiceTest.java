package com.ismael.hangman;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
public class WordServiceTest {

    @Mock
    private WordRepository wordRepository;

    @InjectMocks
    private WordService wordService;

    @Test
    void testGetRandomWord_ReturnsWord() {
        // Mock data
        Word mockWord = new Word();
        mockWord.setSpanishWord("GUITARRA");
        mockWord.setCategory("Música");

        // Tell mock repository what to return
        when(wordRepository.findRandomWord()).thenReturn(mockWord);

        // Call the service
        Word result = wordService.getRandomWord();

        // Verify assertions
        assertNotNull(result);
        assertEquals("GUITARRA", result.getSpanishWord());
        assertEquals("Música", result.getCategory());
        verify(wordRepository, times(1)).findRandomWord();
    }
}