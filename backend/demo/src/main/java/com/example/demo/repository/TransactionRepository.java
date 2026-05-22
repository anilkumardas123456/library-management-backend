package com.example.demo.repository;

import com.example.demo.emun.TransactionStatus;
import com.example.demo.entity.Book;
import com.example.demo.entity.BookTransaction;
import com.example.demo.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TransactionRepository
        extends JpaRepository<BookTransaction, Long> {

    Optional<BookTransaction>
    findByMemberAndBookAndStatus(
            Member member,
            Book book,
            TransactionStatus status);

    List<BookTransaction> findByMemberId(Long memberId);

    List<BookTransaction> findByBookId(Long bookId);
}