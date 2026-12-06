package crypto_wallet.controller;

import crypto_wallet.dto.LoginRequest;
import crypto_wallet.dto.SignupRequest;
import crypto_wallet.entity.User;
import crypto_wallet.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "${CORS_ALLOWED_ORIGINS:*}")
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signup")
    public ResponseEntity<String> signup(
            @Valid @RequestBody SignupRequest request) {

        User user = new User();

        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        User newUser = userService.signup(user);

        if (newUser == null) {
            return ResponseEntity.status(409)
                    .body("Email already registered");
        }

        return ResponseEntity.ok("Signup successful");
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @Valid @RequestBody LoginRequest request) {

        User loggedInUser =
                userService.login(
                        request.getEmail(),
                        request.getPassword()
                );

        if (loggedInUser != null) {
            return ResponseEntity.ok(
                    String.valueOf(loggedInUser.getId())
            );
        }

        return ResponseEntity.status(401)
                .body("Invalid email or password");
    }
}