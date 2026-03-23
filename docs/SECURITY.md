# Security Policy

## Supported Versions

We inherently support the latest stable execution logic provided by the active HOPE repository branches.

| Version | Supported          |
| ------- | ------------------ |
| v0.2.x  | :white_check_mark: |
| v0.1.x  | :x:                |

## Reporting a Vulnerability

Security within open-source, decentralized tools targeting marginalized protections is absolutely paramount.
If you believe you have discovered a vulnerability within the HOPE integration layers, **DO NOT** open a public issue.

1. Please email the maintainers at `security@hope-pragma.example.com` or utilize GitHub's private vulnerability reporting feature against this repository.
2. Provide a detailed summary of the attack vector (especially if it overrides the Content-Security Policy or spoofing Web3 payloads).
3. The maintainers will respond logarithmically within 48 hours to confirm reception and timeline the patch.

**Note:** As this project avoids centralized NodeJS backends in favor of P2P functional caches and generic GitHub Issue REST fetchers, the attack surface is primarily strictly confined to XSS and client wallet injection attempts. Therefore, explicit CSP policies and robust DOM sanitization are mandated across all pull requests.
