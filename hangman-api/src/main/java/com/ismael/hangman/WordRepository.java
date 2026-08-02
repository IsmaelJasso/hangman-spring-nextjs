package com.ismael.hangman;

import org.springframework.data.jpa.repository.JpaRepository;

public interface WordRepository extends JpaRepository<Word, Long> {
    // Page<Word> findAll(Pageable pageable) is already built-in!
}
