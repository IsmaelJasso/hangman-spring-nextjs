package com.ismael.hangman;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class WordServiceTest {

    @Mock
    private WordRepository wordRepository;

    @InjectMocks
    private WordService wordService;

    @Test
    public void getRandomWord_ReturnsWordSuccessfully() {
        // 1. Arrange: Create a mock Word and tell the mocked repo how to behave
        Word mockWord = new Word();
        mockWord.setSpanishWord("PARAGUAS");

        when(wordRepository.count()).thenReturn(100L);
        when(wordRepository.findAll(any(PageRequest.class)))
                .thenReturn(new PageImpl<>(Collections.singletonList(mockWord)));

        // 2. Act: Call the service method
        Word result = wordService.getRandomWord();

        // 3. Assert: Verify the correct word was returned and pagination was called
        assertNotNull(result);
        assertEquals("PARAGUAS", result.getSpanishWord());
        verify(wordRepository, times(1)).count();
        verify(wordRepository, times(1)).findAll(any(PageRequest.class));
    }

    @Test
    public void getRandomWord_ThrowsExceptionWhenDatabaseIsEmpty() {
        // Arrange: Simulate an empty database
        when(wordRepository.count()).thenReturn(0L);

        // Act & Assert: Ensure it throws an exception rather than crashing
        assertThrows(RuntimeException.class, () -> wordService.getRandomWord());
        verify(wordRepository, never()).findAll(any(PageRequest.class));
    }
}