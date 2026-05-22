package com.example.demo.service;

import com.example.demo.dto.BookRequestDTO;
import com.example.demo.dto.DashboardResponseDTO;
import com.example.demo.entity.Book;


import java.util.List;

public interface BookService {

    Book addBook(BookRequestDTO dto);

    Book updateBook(Long id, BookRequestDTO dto);

    void deleteBook(Long id);

    List<Book> getAllBooks();

    Book getBookById(Long id);

    List<Book> searchBooks(String keyword);

    //DashboardResponseDTO getDashboardData();
}