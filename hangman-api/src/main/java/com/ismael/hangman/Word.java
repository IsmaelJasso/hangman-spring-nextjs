package com.ismael.hangman;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

/**
 * This is a vocabulary word in the hangman game.
 * The Entity annotation tells hibernate to map this class to the database table
 * and the table that it is mapped to is shown by the table annotation 
 */
@Entity
@Table(name = "words")
@Data
public class Word {

	/**
	 * The ID will autoinrement to make sure that every word has a unique ID
	 */
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	/*
	 * This will be the word that will be guessed in the game
	 */
	@Column(name = "spanish_word", nullable = false)
	private String spanishWord;
	
	/*
	 * This is a hint to the player that will let them know the category of the game
	 */
	@Column(nullable = false)
	private String category;
	
	
	// Getters and Setters
	
	public Long getId() {
		return id;
	}
	
	public void setId(Long id) {
		this.id = id;
	}
	
	public String getSpanishWord() {
		return spanishWord;
	}
	
	public void setSpanishWord(String sWord) {
		this.spanishWord = sWord;
	}
	
	public String getCategory() {
		return category;
	}
	
	public void setCategory(String cat) {
		this.category = cat;
	}
}
