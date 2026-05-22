package com.example.demo.controller;


import com.example.demo.dto.IssueRequest;
import com.example.demo.entity.BookTransaction;
import com.example.demo.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
@CrossOrigin("*")
public class TransactionController {

    private final TransactionService service;

   @PostMapping("/issue")
    public BookTransaction issueBook(@RequestBody IssueRequest request) {
        return service.issueBook(request.getMemberId(), request.getBookId());
    }

    @PostMapping("/return/{transactionId}")
    public BookTransaction returnBook(
            @PathVariable Long transactionId) {

        return service.returnBook(transactionId);
    }

    @GetMapping("/member/{memberId}")
    public List<BookTransaction>
    getMemberTransactions(
            @PathVariable Long memberId) {

        return service.getMemberTransactions(memberId);
    }

    @GetMapping("/book/{bookId}")
    public List<BookTransaction>
    getBookTransactions(
            @PathVariable Long bookId) {

        return service.getBookTransactions(bookId);
    }

    @GetMapping
    public List<BookTransaction> getAllTransactions() {
        return service.getAllTransactions();
    }
}