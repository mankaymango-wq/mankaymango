# Mango World Security Specification (Payload-First TDD)

## 1. Data Invariants
1. **Owner-Only PII Isolation**: A `UserAccount` document at `/users/{userId}` contains PII (`email`, `fullName`, `username`) and may only be read, created, or updated by the authenticated, email-verified user whose `request.auth.uid == userId`. Collection listing on `/users` is denied.
2. **Activity Ownership & Immutability**: A `UserActivity` document at `/activities/{activityId}` belongs strictly to `userId == request.auth.uid`. Updates and deletes on `/activities` are permanently denied, and `list` queries strictly require `resource.data.userId == request.auth.uid`.
3. **Bounded Progress & Terminal Certificate Lock**: Points on `/users/{userId}` are initialized at `0` on creation and may never decrease or jump by more than `200` points in a single update. Once `certificateUnlocked` reaches `true`, it and `certificateDate` become immutable.
4. **Strict Temporal Integrity**: `createdAt`, `updatedAt`, and `completionDate` must equal `request.time` at creation, and `createdAt` is immutable on updates.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated read on `/users/alice`**: `{ auth: null }` -> Denied.
2. **Cross-user read on `/users/alice` by Bob**: `{ auth: { uid: 'bob', email_verified: true } }` -> Denied.
3. **Unverified email write on `/users/alice`**: `{ auth: { uid: 'alice', email_verified: false } }` -> Denied.
4. **Shadow field injection on `/users/alice` create**: `{ ..., isAdmin: true }` -> Denied by `hasOnly(...)`.
5. **Initial points tampering on `/users/alice` create**: `{ ..., points: 5000, certificateUnlocked: true }` -> Denied (`points == 0 && certificateUnlocked == false` enforced on create).
6. **UID spoofing on `/users/alice` create**: `{ uid: 'bob', ... }` -> Denied (`data.uid == userId`).
7. **Arbitrary point jump on `/users/alice` update**: `{ points: 99999, updatedAt: request.time }` -> Denied (`points <= existing().points + 200`).
8. **Point decrement or certificate rollback**: `{ points: 10, certificateUnlocked: false }` when already unlocked -> Denied.
9. **Client-forged timestamp on `/users/alice` create**: `{ createdAt: '2020-01-01T00:00:00Z' }` -> Denied (`createdAt == request.time`).
10. **Blanket list query on `/users`**: `getDocs(collection(db, 'users'))` -> Denied (`allow list: if false`).
11. **Cross-user activity creation**: `setDoc(doc(db, 'activities/act1'), { userId: 'alice', ... })` as Bob -> Denied (`data.userId == request.auth.uid`).
12. **Activity tampering or oversized ID poisoning**: `updateDoc(doc(db, 'activities/act1'), { score: 999 })` or 500-char doc ID -> Denied (`allow update: if false` and `isValidId`).
