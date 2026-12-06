package crypto_wallet.controller;

import crypto_wallet.entity.Transaction;
import crypto_wallet.service.TransactionService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transaction")
@CrossOrigin(origins = "${CORS_ALLOWED_ORIGINS:*}")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(
            TransactionService transactionService) {

        this.transactionService = transactionService;
    }

    @GetMapping("/{userId}")
    public List<Transaction> getTransactions(
            @PathVariable Long userId) {

        return transactionService
                .getUserTransactions(userId);
    }
}