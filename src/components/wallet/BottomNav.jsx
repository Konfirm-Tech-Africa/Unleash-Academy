export default function BottomNav() {
  return (
    <div className="sticky bottom-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <div className="p-4">
        <button className="w-full rounded-xl bg-[var(--primary-color)] py-4 text-center text-base font-semibold text-white hover:bg-blue-700 transition-colors">
          Add Funds
        </button>
      </div>
      <nav className="flex items-center justify-around border-t border-gray-200 px-2 py-1">
        <a className="flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-[var(--primary-color)]" href="#">
          <span className="material-symbols-outlined">account_balance_wallet</span>
          <span className="text-xs font-medium">Wallet</span>
        </a>
        <a className="flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-gray-500 hover:text-[var(--primary-color)] transition-colors" href="#">
          <span className="material-symbols-outlined !font-light">receipt_long</span>
          <span className="text-xs font-medium">Transactions</span>
        </a>
        <a className="flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-gray-500 hover:text-[var(--primary-color)] transition-colors" href="#">
          <span className="material-symbols-outlined !font-light">person</span>
          <span className="text-xs font-medium">Profile</span>
        </a>
      </nav>
      <div className="h-5 bg-white"></div>
    </div>
  );
}