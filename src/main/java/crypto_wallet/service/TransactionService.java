package crypto_wallet.service;

import crypto_wallet.entity.Transaction;
import crypto_wallet.entity.TransactionRepository;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(
            TransactionRepository transactionRepository) {

        this.transactionRepository = transactionRepository;
    }

    public void createTransaction(
            Long senderId,
            Long receiverId,
            BigDecimal amount,
            String type) {

        Transaction transaction = new Transaction();

        transaction.setSenderId(senderId);
        transaction.setReceiverId(receiverId);
        transaction.setAmount(amount);
        transaction.setType(type);
        transaction.setTimestamp(LocalDateTime.now());

        transactionRepository.save(transaction);
    }

    public List<Transaction> getUserTransactions(Long userId) {

        return transactionRepository
                .findBySenderIdOrReceiverIdOrderByTimestampDesc(
                        userId,
                        userId
                );
    }
}