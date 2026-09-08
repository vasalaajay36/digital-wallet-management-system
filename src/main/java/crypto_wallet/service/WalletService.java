package crypto_wallet.service;

import crypto_wallet.entity.User;
import crypto_wallet.entity.UserRepository;
import crypto_wallet.entity.Wallet;
import crypto_wallet.entity.WalletRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class WalletService {

    private final WalletRepository walletRepository;
    private final UserRepository userRepository;
    private final TransactionService transactionService;

    public WalletService(
            WalletRepository walletRepository,
            UserRepository userRepository,
            TransactionService transactionService) {

        this.walletRepository = walletRepository;
        this.userRepository = userRepository;
        this.transactionService = transactionService;
    }

    public Wallet createWallet(Long userId) {

        User user =
                userRepository.findById(userId).orElse(null);

        if (user == null) {
            return null;
        }

        Wallet existingWallet =
                walletRepository.findByUserId(userId);

        if (existingWallet != null) {
            return existingWallet;
        }

        Wallet wallet = new Wallet();

        wallet.setUser(user);
        wallet.setBalance(BigDecimal.ZERO);

        return walletRepository.save(wallet);
    }

    public Wallet getWallet(Long userId) {

        return walletRepository.findByUserId(userId);
    }

    @Transactional
    public Wallet addMoney(
            Long userId,
            BigDecimal amount) {

        Wallet wallet =
                walletRepository.findByUserId(userId);

        if (wallet == null) {
            return null;
        }

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {
            return null;
        }

        wallet.setBalance(
                wallet.getBalance().add(amount)
        );

        Wallet savedWallet =
                walletRepository.save(wallet);

        transactionService.createTransaction(
                null,
                userId,
                amount,
                "ADD"
        );

        return savedWallet;
    }

    @Transactional
    public boolean sendMoney(
            Long senderId,
            Long receiverId,
            BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {
            return false;
        }

        if (senderId.equals(receiverId)) {
            return false;
        }

        Wallet senderWallet =
                walletRepository.findByUserId(senderId);

        Wallet receiverWallet =
                walletRepository.findByUserId(receiverId);

        if (senderWallet == null ||
                receiverWallet == null) {

            return false;
        }

        if (senderWallet.getBalance()
                .compareTo(amount) < 0) {
            return false;
        }

        senderWallet.setBalance(
                senderWallet.getBalance()
                        .subtract(amount)
        );

        receiverWallet.setBalance(
                receiverWallet.getBalance()
                        .add(amount)
        );

        walletRepository.save(senderWallet);
        walletRepository.save(receiverWallet);

        transactionService.createTransaction(
                senderId,
                receiverId,
                amount,
                "SEND"
        );

        return true;
    }
}