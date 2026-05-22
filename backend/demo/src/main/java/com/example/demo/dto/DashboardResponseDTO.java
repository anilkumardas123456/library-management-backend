package com.example.demo.dto;

import com.example.demo.entity.Book;
import lombok.Setter;

import java.util.List;

@Setter
public class DashboardResponseDTO {
    int totalBooks;
    int availableBooks;
    int issuedBooks;
    List<Book> bookList;

    @Override
    public String toString() {
        return "DashboardResponseDTO{" +
                "totalBooks=" + totalBooks +
                ", availableBooks=" + availableBooks +
                ", issuedBooks=" + issuedBooks +
                ", bookListSize=" + (bookList != null ? bookList.size() : 0) +
                '}';
    }
}
