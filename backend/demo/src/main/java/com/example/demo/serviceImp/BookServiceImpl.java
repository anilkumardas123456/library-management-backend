package com.example.demo.serviceImp;

import com.example.demo.dto.BookRequestDTO;
import com.example.demo.entity.Book;
import com.example.demo.repository.BookRepository;
import com.example.demo.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookServiceImpl implements BookService {

    private final BookRepository repository;

    @Override
    public Book addBook(BookRequestDTO dto) {

        repository.findByIsbn(dto.getIsbn())
                .ifPresent(book -> {
                    throw new RuntimeException("ISBN already exists");
                });

        Book book = Book.builder()
                .title(dto.getTitle())
                .author(dto.getAuthor())
                .isbn(dto.getIsbn())
                .category(dto.getCategory())
                .totalCopies(dto.getTotalCopies())
                .availableCopies(dto.getAvailableCopies())
                .shelfLocation(dto.getShelfLocation())
                .build();

        return repository.save(book);
    }

    @Override
    public Book updateBook(Long id, BookRequestDTO dto) {

        Book book = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        book.setTitle(dto.getTitle());
        book.setAuthor(dto.getAuthor());
        book.setCategory(dto.getCategory());
        book.setTotalCopies(dto.getTotalCopies());
        book.setAvailableCopies(dto.getAvailableCopies());
        book.setShelfLocation(dto.getShelfLocation());

        return repository.save(book);
    }

    @Override
    public void deleteBook(Long id) {

        Book book = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        // Soft Delete
        book.setDeleted(true);

        repository.save(book);
    }

    @Override
    public List<Book> getAllBooks() {
        return repository.findActiveBooks();
    }




    @Override
    public Book getBookById(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    @Override
    public List<Book> searchBooks(String keyword) {

        return repository.findByTitleContainingIgnoreCaseAndDeletedFalse(keyword);
    }
}