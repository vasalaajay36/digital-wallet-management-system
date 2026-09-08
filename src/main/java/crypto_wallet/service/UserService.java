package crypto_wallet.service;

import crypto_wallet.entity.User;
import crypto_wallet.entity.UserRepository;
import crypto_wallet.entity.Wallet;
import crypto_wallet.entity.WalletRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final WalletRepository walletRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            WalletRepository walletRepository) {

        this.userRepository = userRepository;
        this.walletRepository = walletRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    @Transactional
    public User signup(User user) {

        // Check if email already exists
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return null;
        }

        // Encrypt password before saving
        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        // Save user
        User savedUser = userRepository.save(user);

        // Create wallet for the new user
        Wallet wallet = new Wallet();
        wallet.setUser(savedUser);
        wallet.setBalance(BigDecimal.ZERO);

        // Save wallet
        walletRepository.save(wallet);

        return savedUser;
    }

    public User login(String email, String password) {

        User user = userRepository.findByEmail(email);

        if (user != null &&
                passwordEncoder.matches(
                        password,
                        user.getPassword()
                )) {

            return user;
        }

        return null;
    }
}