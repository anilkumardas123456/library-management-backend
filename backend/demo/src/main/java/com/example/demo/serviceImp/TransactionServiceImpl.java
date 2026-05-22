package com.example.demo.serviceImp;
import com.example.demo.emun.MemberStatus;
import com.example.demo.emun.TransactionStatus;
import com.example.demo.entity.Book;
import com.example.demo.entity.BookTransaction;
import com.example.demo.entity.Member;
import com.example.demo.repository.BookRepository;
import com.example.demo.repository.MemberRepository;
import com.example.demo.repository.TransactionRepository;
import com.example.demo.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionServiceImpl
        implements TransactionService {

    private final TransactionRepository transactionRepository;
    private final BookRepository bookRepository;
    private final MemberRepository memberRepository;

    @Override
    public BookTransaction issueBook(
            Long memberId,
            Long bookId) {

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Member not found"));

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Book not found"));

        // Rule 1
        if(book.getAvailableCopies() <= 0) {
            throw new RuntimeException(
                    "Book unavailable");
        }

        // Rule 2
        transactionRepository
                .findByMemberAndBookAndStatus(
                        member,
                        book,
                        TransactionStatus.ISSUED)
                .ifPresent(transaction -> {
                    throw new RuntimeException(
                            "Book already issued to this member");
                });

        // Rule 3
        if(member.getStatus() ==
                MemberStatus.INACTIVE) {

            throw new RuntimeException(
                    "Inactive member cannot issue books");
        }

        book.setAvailableCopies(
                book.getAvailableCopies() - 1);

        bookRepository.save(book);

        BookTransaction transaction =
                BookTransaction.builder()
                        .member(member)
                        .book(book)
                        .issuedAt(LocalDateTime.now())
                        .dueDate(
                                LocalDateTime.now().plusDays(14))
                        .status(TransactionStatus.ISSUED)
                        .build();

        return transactionRepository.save(transaction);
    }

    @Override
    public BookTransaction returnBook(
            Long transactionId) {

        BookTransaction transaction =
                transactionRepository.findById(transactionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Transaction not found"));

        if(transaction.getStatus() ==
                TransactionStatus.RETURNED) {

            throw new RuntimeException(
                    "Book already returned");
        }

        Book book = transaction.getBook();

        book.setAvailableCopies(
                book.getAvailableCopies() + 1);

        bookRepository.save(book);

        transaction.setReturnedAt(
                LocalDateTime.now());

        transaction.setStatus(
                TransactionStatus.RETURNED);

        return transactionRepository.save(transaction);
    }

    @Override
    public List<BookTransaction>
    getMemberTransactions(Long memberId) {

        return transactionRepository
                .findByMemberId(memberId);
    }

    @Override
    public List<BookTransaction>
    getBookTransactions(Long bookId) {

        return transactionRepository
                .findByBookId(bookId);
    }

    public List<BookTransaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
}