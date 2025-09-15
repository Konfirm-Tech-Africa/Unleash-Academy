import { getUserProfile } from "./getUserProfile";
import { mockLocalStorage, mockFetch } from "./mockLocalStorage"; // Combine imports

export const apiService = {
  getUserProfile,

  getWalletDetails: async (walletId) => {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!baseUrl) {
      throw new Error("Backend URL is not defined in environment variables.");
    }
    const token = mockLocalStorage.getItem("token");
    if (!token) {
      throw new Error("No authentication token found.");
    }

    try {
      const res = await mockFetch(`${baseUrl}/wallet/balance?walletId=${walletId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        let errorMsg = `Failed to fetch wallet details with status: ${res.status}`;
        try {
          const error = await res.json();
          errorMsg = error.message || errorMsg;
        } catch {}
        throw new Error(errorMsg);
      }

      return res.json();
    } catch (error) {
      console.error("getWalletDetails: Error during fetch:", error.message);
      throw error;
    }
  },

  addFunds: async (walletId, amount) => {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!baseUrl) {
      throw new Error("Backend URL is not defined in environment variables.");
    }
    const token = mockLocalStorage.getItem("token");
    if (!token) {
      throw new Error("No authentication token found.");
    }

    try {
      const res = await mockFetch(`${baseUrl}/wallet/deposit`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ walletId, amount }),
      });

      if (!res.ok) {
        let errorMsg = `Failed to add funds with status: ${res.status}`;
        try {
          const error = await res.json();
          errorMsg = error.message || errorMsg;
        } catch {}
        throw new Error(errorMsg);
      }

      return res.json();
    } catch (error) {
      console.error("addFunds: Error during fetch:", error.message);
      throw error;
    }
  },

  withdrawFunds: async (walletId, amount) => {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!baseUrl) {
      throw new Error("Backend URL is not defined in environment variables.");
    }
    const token = mockLocalStorage.getItem("token");
    if (!token) {
      throw new Error("No authentication token found.");
    }

    try {
      const res = await mockFetch(`${baseUrl}/wallet/withdraw`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ walletId, amount }),
      });

      if (!res.ok) {
        let errorMsg = `Failed to withdraw funds with status: ${res.status}`;
        try {
          const error = await res.json();
          errorMsg = error.message || errorMsg;
        } catch {}
        throw new Error(errorMsg);
      }

      return res.json();
    } catch (error) {
      console.error("withdrawFunds: Error during fetch:", error.message);
      throw error;
    }
  },
};