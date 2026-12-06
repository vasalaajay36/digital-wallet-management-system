package crypto_wallet.controller;

import crypto_wallet.entity.Wallet;
import crypto_wallet.service.WalletService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

@RestController
@RequestMapping("/wallet")
@CrossOrigin(origins = "${CORS_ALLOWED_ORIGINS:*}")
public class WalletController {

    private final WalletService walletService;

    public WalletController(WalletService walletService) {
        this.walletService = walletService;
    }

    @PostMapping("/create/{userId}")
    public ResponseEntity<String> createWallet(
            @PathVariable Long userId) {

        Wallet wallet =
                walletService.createWallet(userId);

        if (wallet == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                "Wallet created successfully"
        );
    }

    @GetMapping("/{userId}")
    public ResponseEntity<BigDecimal> getWallet(
            @PathVariable Long userId) {

        Wallet wallet =
                walletService.getWallet(userId);

        if (wallet == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                wallet.getBalance()
        );
    }

    @PostMapping("/add/{userId}/{amount}")
    public ResponseEntity<BigDecimal> addMoney(
            @PathVariable Long userId,
            @PathVariable BigDecimal amount) {

        Wallet wallet =
                walletService.addMoney(
                        userId,
                        amount
                );

        if (wallet == null) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.ok(
                wallet.getBalance()
        );
    }

    @PostMapping("/send/{senderId}/{receiverId}/{amount}")
    public ResponseEntity<String> sendMoney(
            @PathVariable Long senderId,
            @PathVariable Long receiverId,
            @PathVariable BigDecimal amount) {

        boolean success =
                walletService.sendMoney(
                        senderId,
                        receiverId,
                        amount
                );

        if (!success) {
            return ResponseEntity.badRequest()
                    .body("Money transfer failed");
        }

        return ResponseEntity.ok(
                "Money sent successfully"
        );
    }
}