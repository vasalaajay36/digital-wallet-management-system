package crypto_wallet.entity;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    List<Transaction> findBySenderIdOrReceiverIdOrderByTimestampDesc(
            Long senderId,
            Long receiverId
    );
}