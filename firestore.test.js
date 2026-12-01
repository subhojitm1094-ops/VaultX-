const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");

let testEnv;
const PROJECT_ID = process.env.GCP_PROJECT || "demo-no-project";
const ALICE_UID = "alice_vaultx_01";
const BOB_UID = "bob_vaultx_02";

const [emulatorHost, emulatorPortStr] = (
  process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8085"
).split(":");
const emulatorPort = parseInt(emulatorPortStr, 10);

function validProfile(uid, ts) {
  return {
    userId: uid,
    displayName: "Aarav Sharma",
    mobileNumber: "6290874595",
    photoUrl: "https://example.com/avatar.png",
    walletBalance: 326,
    totalRecharge: 700,
    totalWithdraw: 0,
    totalIncome: 50,
    bankAccountHolder: "Aarav Sharma",
    upiId: "aarav@okaxis",
    bankAccountNumber: "123456789012",
    ifscCode: "UTIB0000123",
    checkInStreak: 1,
    lastCheckInDate: "2026-11-30",
    redeemedCodes: ["WELCOME100"],
    usedUtrNumbers: ["123456789012"],
    createdAt: ts,
    updatedAt: ts,
  };
}

function validOrder(uid, ts) {
  return {
    userId: uid,
    planId: "daily_starter",
    planTitle: "Starter Pack",
    category: "DAILY",
    investedAmount: 295,
    dailyReturn: 276,
    totalValue: 15456,
    totalDays: 56,
    creditedDays: 0,
    creditedAmount: 0,
    remainingAmount: 15456,
    status: "ACTIVE",
    purchasedAt: ts,
    lastCreditedAt: ts,
    updatedAt: ts,
  };
}

function validTx(uid, ts) {
  return {
    userId: uid,
    type: "RECHARGE",
    title: "Wallet Recharge via PhonePe",
    amount: 295,
    feeAmount: 0,
    netAmount: 295,
    paymentMethod: "PhonePe",
    reference: "123456789012",
    destination: "VaultX Wallet",
    status: "SUCCESS",
    createdAt: ts,
  };
}

before(async () => {
  const rules = fs.readFileSync("./firestore.rules", "utf8");
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host: emulatorHost,
      port: emulatorPort,
    },
  });
});

after(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
  }
});

test("Unauthenticated users cannot read or write profiles, orders, or transactions", async () => {
  const db = testEnv.unauthenticatedContext().firestore();
  const ts = new Date(Date.now() - 2000);

  await assertFails(db.collection("users").doc(ALICE_UID).get());
  await assertFails(db.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, ts)));
  await assertFails(db.collection("users").doc(ALICE_UID).collection("orders").get());
  await assertFails(db.collection("users").doc(ALICE_UID).collection("transactions").get());
});

test("Owner can create profile, update profile/bank info, and update wallet ledger", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const created = new Date(Date.now() - 5000);

  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, created))
  );

  // Action 1: Profile & Payout update
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).update({
      mobileNumber: "9876543210",
      upiId: "vaultx@okhdfcbank",
      updatedAt: new Date(Date.now() - 1000),
    })
  );

  // Action 2: Wallet ledger update
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).update({
      walletBalance: 621,
      totalRecharge: 995,
      usedUtrNumbers: ["123456789012", "998877665544"],
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Negative: ghost field / @DocumentId 'id' / immutable createdAt / negative balance / future timestamp
  await assertFails(
    aliceDb.collection("users").doc(ALICE_UID).update({
      isAdmin: true,
      updatedAt: new Date(Date.now() - 500),
    })
  );
  await assertFails(
    aliceDb.collection("users").doc(ALICE_UID).update({
      createdAt: new Date(Date.now() - 500),
      updatedAt: new Date(Date.now() - 500),
    })
  );
  await assertFails(
    aliceDb.collection("users").doc(ALICE_UID).update({
      walletBalance: -50,
      updatedAt: new Date(Date.now() - 500),
    })
  );
  await assertFails(
    aliceDb.collection("users").doc(ALICE_UID).update({
      walletBalance: 700,
      updatedAt: new Date(Date.now() + 60000),
    })
  );
});

test("Cross-user isolation blocks Bob from reading or modifying Alice's data and blocks users list", async () => {
  const created = new Date(Date.now() - 5000);
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const adminDb = ctx.firestore();
    await adminDb.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, created));
    await adminDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("orders")
      .doc("ord_1")
      .set(validOrder(ALICE_UID, created));
    await adminDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("transactions")
      .doc("tx_1")
      .set(validTx(ALICE_UID, created));
  });

  const bobDb = testEnv.authenticatedContext(BOB_UID).firestore();
  await assertFails(bobDb.collection("users").get());
  await assertFails(bobDb.collection("users").doc(ALICE_UID).get());
  await assertFails(
    bobDb.collection("users").doc(ALICE_UID).update({ walletBalance: 999999, updatedAt: created })
  );
  await assertFails(bobDb.collection("users").doc(ALICE_UID).collection("orders").get());
  await assertFails(bobDb.collection("users").doc(ALICE_UID).collection("transactions").get());
});

test("Orders support Kotlin create, list, automatic daily settlement update, and terminal COMPLETED lock", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const created = new Date(Date.now() - 10000);

  // Create parent user first (Parent Gate existsAfter)
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, created))
  );

  // Create order (no 'id' field)
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).collection("orders").doc("order_01").set(validOrder(ALICE_UID, created))
  );

  // Reject order with forbidden '@DocumentId' id field
  await assertFails(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("orders")
      .doc("order_02")
      .set({ ...validOrder(ALICE_UID, created), id: "order_02" })
  );

  // List subcollection (mirrors Kotlin observeOrders)
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).collection("orders").get()
  );

  // Daily settlement update -> COMPLETED
  await assertSucceeds(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("orders")
      .doc("order_01")
      .update({
        creditedDays: 56,
        creditedAmount: 15456,
        remainingAmount: 0,
        status: "COMPLETED",
        lastCreditedAt: new Date(Date.now() - 1000),
        updatedAt: new Date(Date.now() - 1000),
      })
  );

  // Terminal State Locking: completed order cannot be updated again or deleted
  await assertFails(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("orders")
      .doc("order_01")
      .update({
        creditedDays: 56,
        creditedAmount: 15456,
        remainingAmount: 0,
        status: "ACTIVE",
        lastCreditedAt: new Date(Date.now() - 500),
        updatedAt: new Date(Date.now() - 500),
      })
  );
  await assertFails(
    aliceDb.collection("users").doc(ALICE_UID).collection("orders").doc("order_01").delete()
  );
});

test("Transactions are append-only and strictly owner-scoped", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const created = new Date(Date.now() - 5000);

  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).set(validProfile(ALICE_UID, created))
  );
  await assertSucceeds(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("transactions")
      .doc("tx_01")
      .set(validTx(ALICE_UID, created))
  );
  await assertSucceeds(
    aliceDb.collection("users").doc(ALICE_UID).collection("transactions").get()
  );

  // Transactions cannot be mutated or deleted
  await assertFails(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("transactions")
      .doc("tx_01")
      .update({ amount: 9999 })
  );
  await assertFails(
    aliceDb
      .collection("users")
      .doc(ALICE_UID)
      .collection("transactions")
      .doc("tx_01")
      .delete()
  );
});
