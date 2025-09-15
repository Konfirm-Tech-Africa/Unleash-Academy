export const mockLocalStorage = {
  data: {
    token: 'accessToken',
    refreshToken: 'refreshToken',
    userType: 'driver',
    userName: 'John Doe',
    isKycVerified: 'true',
    isProfileComplete: 'true'
  },
  getItem(key) {
    return this.data[key] || null;
  },
  setItem(key, value) {
    this.data[key] = value;
  },
  removeItem(key) {
    delete this.data[key];
  },
  clear() {
    this.data = {};
  }
};

export const mockFetch = async (url, options) => {
  const token = options?.headers?.Authorization?.split(' ')[1];

  // Simulate a delay for network request
  await new Promise(resolve => setTimeout(resolve, 500));

  if (!token || token !== 'accessToken') {
    return {
      status: 401,
      ok: false,
      json: () => Promise.resolve({ message: 'Token expired or invalid.' }),
    };
  }

  // Simulate success for profile fetch
  if (url.includes('/profile')) {
    return {
      status: 200,
      ok: true,
      json: () => Promise.resolve({
        user: { id: 'user_123' },
        profile: { walletId: 'wallet_abc456' }
      }),
    };
  }
  
  // Simulate wallet details fetch
  if (url.includes('/wallet/balance')) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      status: 200,
      ok: true,
      json: () => Promise.resolve({
        wallet: {
          id: 'wallet_abc456',
          balance: 5250.00,
          currency: '₦',
          transactions: [
            { id: 't1', description: 'Ride to Osun Mall', amount: -2000.00, type: 'debit', date: 'Jul 20, 2025' },
            { id: 't2', description: 'Top-up from Card', amount: 5000.00, type: 'credit', date: 'Jul 19, 2025' },
          ],
        },
      }),
    };
  }

  // Simulate add funds
  if (url.includes('/wallet/deposit')) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const { amount } = JSON.parse(options.body);
    return {
      status: 200,
      ok: true,
      json: () => Promise.resolve({ success: true, message: `Successfully added ${amount} to your wallet.` }),
    };
  }
  
  // Simulate withdraw funds
  if (url.includes('/wallet/withdraw')) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const { amount } = JSON.parse(options.body);
    return {
      status: 200,
      ok: true,
      json: () => Promise.resolve({ success: true, message: `Successfully withdrew ${amount} from your wallet.` }),
    };
  }

  return { status: 404, ok: false, json: () => Promise.resolve({ message: 'Not Found' }) };
};