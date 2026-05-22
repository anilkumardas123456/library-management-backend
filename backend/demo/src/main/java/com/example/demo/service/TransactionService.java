package com.example.demo.service;


import com.example.demo.entity.BookTransaction;

import java.util.List;

public interface TransactionService {

    BookTransaction issueBook(
            Long memberId,
            Long bookId);

    BookTransaction returnBook(
            Long transactionId);

    List<BookTransaction>
    getMemberTransactions(Long memberId);

    List<BookTransaction>
    getBookTransactions(Long bookId);

    List<BookTransaction> getAllTransactions();

}