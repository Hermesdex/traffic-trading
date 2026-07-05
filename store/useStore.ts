'use client';
import { create } from "zustand";

export type Role = "member" | "admin";

export interface User {
  id: string;
  email: string;
  role: Role;
  name: string;
  balance: number;
  kycStatus: "none" | "pending" | "success" | "rejected";
}

export interface DepositRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: string;
  proofUrl?: string;
  status: "pending" | "success" | "rejected";
  createdAt: string;
}

export interface WithdrawRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: string;
  accountName: string;
  accountNumber: string;
  status: "pending" | "success" | "rejected";
  createdAt: string;
}

export interface KycRequest {
  id: string;
  userId: string;
  userName: string;
  fullName: string;
  idNumber: string;
  documentUrl?: string;
  status: "pending" | "success" | "rejected";
  createdAt: string;
}

interface AppState {
  currentUser: User | null;
  setUser: (user: User | null) => void;

  deposits: DepositRequest[];
  addDeposit: (d: DepositRequest) => void;
  updateDepositStatus: (id: string, status: DepositRequest["status"]) => void;

  withdrawals: WithdrawRequest[];
  addWithdrawal: (w: WithdrawRequest) => void;
  updateWithdrawalStatus: (id: string, status: WithdrawRequest["status"]) => void;

  kycs: KycRequest[];
  addKyc: (k: KycRequest) => void;
  updateKycStatus: (id: string, status: KycRequest["status"]) => void;

  users: User[];
  updateUserBalance: (userId: string, amount: number) => void;
}

const MEMBERS: User[] = [
  { id: "u1", email: "member@demo.local", role: "member", name: "Member Demo", balance: 1250.5, kycStatus: "success" },
  { id: "u2", email: "budi@demo.local", role: "member", name: "Budi", balance: 320, kycStatus: "none" },
  { id: "u3", email: "siti@demo.local", role: "member", name: "Siti", balance: 890, kycStatus: "pending" },
];

const ADMIN: User = { id: "a1", email: "admin@demo.local", role: "admin", name: "Admin", balance: 0, kycStatus: "success" };

export const useStore = create<AppState>((set) => ({
  currentUser: null,
  setUser: (currentUser) => set({ currentUser }),

  deposits: [
    { id: "d1", userId: "u1", userName: "Member Demo", amount: 500, method: "Bank Transfer", status: "pending", createdAt: new Date().toISOString() },
    { id: "d2", userId: "u2", userName: "Budi", amount: 200, method: "E-Wallet", status: "success", createdAt: new Date(Date.now() - 86400000).toISOString() },
  ],
  addDeposit: (deposit) => set((s) => ({ deposits: [deposit, ...s.deposits] })),
  updateDepositStatus: (id, status) => set((s) => ({
    deposits: s.deposits.map((d) => (d.id === id ? { ...d, status } : d)),
  })),

  withdrawals: [
    { id: "w1", userId: "u1", userName: "Member Demo", amount: 150, method: "Bank", accountName: "Member Demo", accountNumber: "123456", status: "pending", createdAt: new Date().toISOString() },
    { id: "w2", userId: "u3", userName: "Siti", amount: 300, method: "E-Wallet", accountName: "Siti", accountNumber: "987654", status: "success", createdAt: new Date(Date.now() - 86400000).toISOString() },
  ],
  addWithdrawal: (withdrawal) => set((s) => ({ withdrawals: [withdrawal, ...s.withdrawals] })),
  updateWithdrawalStatus: (id, status) => set((s) => ({
    withdrawals: s.withdrawals.map((w) => (w.id === id ? { ...w, status } : w)),
  })),

  kycs: [
    { id: "k1", userId: "u2", userName: "Budi", fullName: "Budi Santoso", idNumber: "3201234567890001", status: "pending", createdAt: new Date().toISOString() },
  ],
  addKyc: (kyc) => set((s) => ({ kycs: [kyc, ...s.kycs] })),
  updateKycStatus: (id, status) => set((s) => ({
    kycs: s.kycs.map((k) => (k.id === id ? { ...k, status } : k)),
  })),

  users: [ADMIN, ...MEMBERS],
  updateUserBalance: (userId, amount) => set((s) => ({
    users: s.users.map((u) => (u.id === userId ? { ...u, balance: u.balance + amount } : u)),
    currentUser: s.currentUser && s.currentUser.id === userId ? { ...s.currentUser, balance: s.currentUser.balance + amount } : s.currentUser,
  })),
}));
