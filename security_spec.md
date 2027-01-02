# Project Resilience Hall of Fame — Security Specification

## 1. Data Invariants
1. **No Private PII**: `/hallOfFame/{entryId}` stores only donor-selected public recognition fields (`displayName`, `roleOrLocation`, `tier`, `message`, `photoDataUrl`, `consentGiven`, `consentTimestamp`, `source`, `createdAt`). Emails, phone numbers, and card/bank details are strictly forbidden.
2. **Affirmative Consent Gate**: A document cannot be created unless `consentGiven == true` and cannot be read (`get` or `list`) unless `resource.data.consentGiven == true`.
3. **Strict Schema / Zero Shadow Fields**: Creates must match `hasAll(required)` AND `hasOnly(allowed)`. No extra fields (`isAdmin`, `verified`, `email`, etc.) are accepted.
4. **Immutable Public Records**: Clients can never `update` an existing Hall of Fame entry.
5. **Admin-Only Moderation**: Only a verified Google account matching `komumechupdates@gmail.com` (`request.auth.token.email_verified == true`) can `delete` an entry.
6. **Temporal Integrity**: Both `createdAt` and `consentTimestamp` must equal `request.time`.
7. **Media Size & Type Guard**: `photoDataUrl` must be empty (`""`) or a base64 `image/jpeg`/`image/webp` data URL with length `<= 80000` chars (client compresses and center-crops to `320x320`, stripping EXIF/GPS metadata).
8. **Path Hardening**: Single-document operations validate `entryId` against `^[a-zA-Z0-9_\-]+$` with length `<= 128`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Missing Consent**: `{ ..., consentGiven: false }`
2. **Non-boolean Consent**: `{ ..., consentGiven: "yes" }`
3. **Shadow / Ghost Field**: `{ ..., isVerified: true }`
4. **PII Leak Field**: `{ ..., email: "donor@example.com" }`
5. **Oversized Display Name**: `{ ..., displayName: "A".repeat(81) }`
6. **Empty Display Name**: `{ ..., displayName: " " }` (rejected by minLength / size >= 2)
7. **Invalid Tier Spoof**: `{ ..., tier: "Founder" }`
8. **Forged Timestamp**: `{ ..., createdAt: new Date("2020-01-01") }`
9. **Malicious Photo URI / XSS**: `{ ..., photoDataUrl: "javascript:alert(1)" }`
10. **Oversized Photo Payload**: `{ ..., photoDataUrl: "data:image/jpeg;base64," + "A".repeat(80000) }`
11. **Public Update Tampering**: `updateDoc(doc(db, 'hallOfFame', id), { displayName: "Hacked" })`
12. **Unverified Admin Delete**: `deleteDoc(doc(db, 'hallOfFame', id))` with `email_verified: false` or non-admin email
