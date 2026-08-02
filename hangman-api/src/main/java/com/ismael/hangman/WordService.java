package com.ismael.hangman;

import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

/**
 * this is what communicates with both the controller and repository and is responsible for 
 * handling the word business logic.
 */
@Service
public class WordService {

	@Autowired
	private WordRepository wordRepository;
	
	private final Random random = new Random();
	
	public WordService(WordRepository wordRepository) {
		this.wordRepository = wordRepository;
	}
	
	/*
	 * Gets a word from the database that will start the game and it returns the random word
	 * object
	 */
	public Word getRandomWord() {
		long count = wordRepository.count();
		if(count == 0) {
			throw new RuntimeException("No words in Database");
		}
		
		int randomOffset = random.nextInt((int) count);
		Page<Word> wordPage = wordRepository.findAll(PageRequest.of(randomOffset, 1));
		return wordPage.getContent().get(0);
	}
}
