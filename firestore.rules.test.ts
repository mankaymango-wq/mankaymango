/**
 * Mango World — Firestore Security Rules Payload Test Specification (Phase 0 TDD)
 * Verifies the "Dirty Dozen" attack payloads against firestore.rules.
 */

export interface DirtyDozenTestCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
  enforcedByPillar: string;
}

export const dirtyDozenPayloads: DirtyDozenTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated read on /users/alice',
    collectionPath: '/users/alice',
    operation: 'get',
    auth: null,
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 6: PII Isolation (isOwner)',
  },
  {
    id: 2,
    name: 'Cross-user read on /users/alice by bob',
    collectionPath: '/users/alice',
    operation: 'get',
    auth: { uid: 'bob', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 6: PII Isolation (isOwner)',
  },
  {
    id: 3,
    name: 'Unverified email write on /users/alice',
    collectionPath: '/users/alice',
    operation: 'create',
    auth: { uid: 'alice', email_verified: false },
    payload: { uid: 'alice', fullName: 'Alice' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Verified User Gate (email_verified == true)',
  },
  {
    id: 4,
    name: 'Shadow field injection (isAdmin: true) on /users/alice create',
    collectionPath: '/users/alice',
    operation: 'create',
    auth: { uid: 'alice', email_verified: true },
    payload: { uid: 'alice', fullName: 'Alice', isAdmin: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 2: Validation Blueprints (hasOnly)',
  },
  {
    id: 5,
    name: 'Initial points tampering on /users/alice create',
    collectionPath: '/users/alice',
    operation: 'create',
    auth: { uid: 'alice', email_verified: true },
    payload: { uid: 'alice', points: 5000, certificateUnlocked: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 2 & 6: Initial Zero-State Enforcement',
  },
  {
    id: 6,
    name: 'UID spoofing on /users/alice create',
    collectionPath: '/users/alice',
    operation: 'create',
    auth: { uid: 'alice', email_verified: true },
    payload: { uid: 'bob', fullName: 'Alice' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 2: Identity Integrity (data.uid == userId)',
  },
  {
    id: 7,
    name: 'Arbitrary point jump (+99999) on /users/alice update',
    collectionPath: '/users/alice',
    operation: 'update',
    auth: { uid: 'alice', email_verified: true },
    payload: { points: 99999 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 4: Action-Based Bounded Increment (<= +200)',
  },
  {
    id: 8,
    name: 'Certificate rollback after unlock on /users/alice update',
    collectionPath: '/users/alice',
    operation: 'update',
    auth: { uid: 'alice', email_verified: true },
    payload: { certificateUnlocked: false, certificateDate: '' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Terminal State Locking',
  },
  {
    id: 9,
    name: 'Client-forged timestamp on /users/alice create',
    collectionPath: '/users/alice',
    operation: 'create',
    auth: { uid: 'alice', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Temporal Integrity (createdAt == request.time)',
  },
  {
    id: 10,
    name: 'Blanket collection list on /users',
    collectionPath: '/users',
    operation: 'list',
    auth: { uid: 'alice', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 8: Secure List Queries (allow list: if false)',
  },
  {
    id: 11,
    name: 'Cross-user activity creation on /activities/act1',
    collectionPath: '/activities/act1',
    operation: 'create',
    auth: { uid: 'bob', email_verified: true },
    payload: { userId: 'alice', activityKey: 'guess_variety:easy:1', score: 100 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 2: Identity Integrity (data.userId == request.auth.uid)',
  },
  {
    id: 12,
    name: 'Activity update or oversized document ID poisoning',
    collectionPath: `/activities/${'a'.repeat(500)}`,
    operation: 'update',
    auth: { uid: 'alice', email_verified: true },
    payload: { score: 999 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByPillar: 'Pillar 3: Path Variable Hardening (isValidId) & Immutability',
  },
];
