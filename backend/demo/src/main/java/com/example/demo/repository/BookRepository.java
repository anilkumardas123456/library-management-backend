package com.example.demo.repository;


import com.example.demo.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface BookRepository extends JpaRepository<Book, Long> {

    Optional<Book> findByIsbn(String isbn);

    List<Book> findByDeletedFalse();

    @Query("SELECT b FROM Book b WHERE b.deleted = false OR b.deleted IS NULL")
    List<Book> findActiveBooks();

    @Query("SELECT COALESCE(SUM(b.totalCopies), 0) FROM Book b WHERE b.deleted = false")
    Long getTotalBooks();

    @Query("SELECT COALESCE(SUM(b.availableCopies), 0) FROM Book b WHERE b.deleted = false")
    Long getAvailableBooks();

    List<Book> findByTitleContainingIgnoreCaseAndDeletedFalse(String title);

    List<Book> findByAuthorContainingIgnoreCaseAndDeletedFalse(String author);

    List<Book> findByCategoryContainingIgnoreCaseAndDeletedFalse(String category);
}