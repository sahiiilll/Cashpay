# Backend integration blueprint

Use a secure server (Node.js/Express, Cloud Functions, or Cloud Run) for:
- Firebase Admin SDK / custom admin claims
- Campaign approval/rejection/start/pause/stop
- Wallet ledger and transaction validation
- Cashfree order creation and payment verification/webhooks

Never expose Cashfree Client Secret, Firebase service-account credentials, or privileged admin credentials in frontend code.

Suggested collections:
users/{uid}
campaigns/{campaignId}
wallets/{uid}
transactions/{transactionId}

Admin access should be enforced server-side with Firebase custom claims and Firestore/server authorization.
