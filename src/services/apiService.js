import { verify } from "crypto";
import { getUserProfile } from "./getUserProfile";
import { mockLocalStorage, mockFetch } from "./mockLocalStorage";

export const apiService = {
  getUserProfile,

  // Create wallet if not exists
  handleCreateWalletIfNotExists: async (userId, mode = "personal") => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = mockLocalStorage.getItem("token");
      
      const res = await mockFetch(`${baseUrl}/wallet/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId, mode }),
      });

      if (!res.ok) throw new Error("Failed to create wallet");
      return await res.json();
    } catch (error) {
      console.error("handleCreateWalletIfNotExists error:", error);
      throw error;
    }
  },

  // Get wallet details
    getWalletDetails: async (walletId) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = mockLocalStorage.getItem("token");
      
      const res = await mockFetch(`${baseUrl}/wallet/balance?walletId=${walletId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error("Failed to fetch wallet details");
      return await res.json();
    } catch (error) {
      console.error("getWalletDetails error:", error);
      throw error;
    }
  },

  // Get wallet balance
  getWalletBalance: async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = mockLocalStorage.getItem("token");
      
      const res = await mockFetch(`${baseUrl}/wallet/balance`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error("Failed to fetch wallet balance");
      return await res.json();
    } catch (error) {
      console.error("getWalletBalance error:", error);
      throw error;
    }
  },

  // Initialize Paystack payment
  initializePaystackPayment: async (email, amount, walletId) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = localStorage.getItem("token") || mockLocalStorage.getItem("token");
      
      if (!token) {
        throw new Error("Authentication token not found");
      }
      
      const res = await fetch(`${baseUrl}/payment/initialize`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, amount, walletId }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${res.status}`);
      }

      return await res.json();
    } catch (error) {
      console.error("initializePaystackPayment error:", error);
      throw error;
    }
  },

  // Verify Paystack payment
  verifyPaystackPayment: async (reference, walletId) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = mockLocalStorage.getItem("token");
      
      const res = await mockFetch(`${baseUrl}/payment/verify`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reference, walletId }),
      });

      if (!res.ok) throw new Error("Failed to verify payment");
      return await res.json();
    } catch (error) {
      console.error("verifyPaystackPayment error:", error);
      throw error;
    }
  },

  // Get transaction history
  getTransactionHistory: async (page = 1, limit = 10) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = mockLocalStorage.getItem("token");
      
      const res = await mockFetch(`${baseUrl}/wallet/transactions?page=${page}&limit=${limit}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error("Failed to fetch transactions");
      return await res.json();
    } catch (error) {
      console.error("getTransactionHistory error:", error);
      throw error;
    }
  },

  // Withdraw funds
  withdrawFunds: async (walletId, amount, bankDetails) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
      const token = mockLocalStorage.getItem("token");
      
      const res = await mockFetch(`${baseUrl}/wallet/withdraw`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ walletId, amount, bankDetails }),
      });

      if (!res.ok) throw new Error("Failed to withdraw funds");
      return await res.json();
    } catch (error) {
      console.error("withdrawFunds error:", error);
      throw error;
    }
  },
};