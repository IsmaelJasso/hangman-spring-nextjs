package com.ismael.hangman;

import org.springframework.stereotype.Service;

/**
 * this is what communicates with both the controller and repository and is responsible for 
 * handling the word business logic.
 */
@Service
public class WordService {

	private final WordRepository wordRepository;
	
	public WordService(WordRepository wordRepository) {
		this.wordRepository = wordRepository;
	}
	
	/*
	 * Gets a word from the database that will start the game and it returns the random word
	 * object
	 */
	public Word getRandomWord() {
		return wordRepository.findRandomWord();
	}
}
