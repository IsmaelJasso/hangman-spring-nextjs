package com.ismael.hangman;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface WordRepository extends JpaRepository<Word, Long>{

	/*
	 * This is the SQL command that will obtain the random word from the file that is in our project
	 * It bypasses JPQL because the Order by rand is specific to sql and it is the most straightforward way to 
	 * shuffle records on the database level.
	 */
	@Query(value = "SELECT * FROM words ORDER BY RAND() LIMIT 1", nativeQuery = true)
	Word findRandomWord();
}
