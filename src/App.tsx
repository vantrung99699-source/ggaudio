/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  ChevronDown, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp 
} from 'lucide-react';

// --- Types ---

type TransactionStatus = 'Completed';

type HistoryType = 'Sponsorship' | 'Selling' | 'Buying' | 'Top-up' | 'Refund';

interface Transaction {
  id: string;
  date: string;
  orderCode: string;
  amount: number;
  status: TransactionStatus;
  reason: string;
}

interface HistoryItem {
  id: string;
  date: string;
  type: HistoryType;
  amount: number;
  reason: string;
}

interface WithdrawItem {
  id: string;
  date: string;
  amount: number;
  status: 'Processing' | 'Success';
  description: string;
}

// --- Mock Data ---

const MOCK_TRANSACTIONS: Transaction[] = Array.from({ length: 25 }, (_, i) => {
  const orderCode = `ORD-${12 + i}`;
  return {
    id: `${i + 1}`,
    date: `${String(1 + Math.floor(i / 5)).padStart(2, '0')}/04/2026 ${String(9 + (i % 8)).padStart(2, '0')}:${String(10 + (i % 50)).padStart(2, '0')}`,
    orderCode,
    amount: 250000 + (i * 50000),
    status: 'Completed',
    reason: `Thanh toán đơn hàng: ${orderCode} sau thời gian tạm giữ`,
  };
});

const MOCK_HISTORY: HistoryItem[] = [
  { id: 'h1', date: '16-12-2023 08:06', type: 'Sponsorship', amount: 5000, reason: 'Được tài trợ bởi bridger_hkc03k' },
  { id: 'h2', date: '07-12-2023 11:12', type: 'Selling', amount: 190000, reason: 'Bán hàng cho shop: joziah_6ktv8c -> mã đơn hàng: KKWX1K7NPJ' },
  { id: 'h3', date: '28-11-2023 14:48', type: 'Buying', amount: -30000, reason: 'Thanh toán cho đơn hàng ZNVHCZ4WFF' },
  { id: 'h4', date: '28-11-2023 14:43', type: 'Buying', amount: -30000, reason: 'Thanh toán cho đơn hàng HW0EXHS7AH' },
  { id: 'h5', date: '13-11-2023 17:01', type: 'Top-up', amount: 10000, reason: 'Nạp tiền từ ngân hàng VCB' },
  { id: 'h6', date: '12-11-2023 10:21', type: 'Buying', amount: -250000, reason: 'Thanh toán cho đơn hàng NBN7USPGIN' },
  { id: 'h7', date: '11-11-2023 15:06', type: 'Buying', amount: -75000, reason: 'Thanh toán cho đơn hàng HA45UR8HNG' },
  { id: 'h8', date: '07-11-2023 11:31', type: 'Selling', amount: 225000, reason: 'Bán hàng cho shop: joziah_6ktv8c -> mã đơn hàng: I2M6J9TMKH' },
  { id: 'h9', date: '03-11-2023 04:36', type: 'Refund', amount: 340000, reason: 'Hoàn tiền cho đơn hàng không hoàn thành(GYV4DBNZBY).' },
  { id: 'h10', date: '02-11-2023 13:59', type: 'Buying', amount: -340000, reason: 'Thanh toán cho đơn hàng GYV4DBNZBY' },
  { id: 'h11', date: '02-11-2023 11:20', type: 'Top-up', amount: 500000, reason: 'Nạp tiền từ ngân hàng VCB' },
  { id: 'h12', date: '31-10-2023 08:15', type: 'Buying', amount: -77000, reason: 'Thanh toán cho đơn hàng W9BNYUKT8P' },
  { id: 'h13', date: '28-10-2023 15:11', type: 'Buying', amount: -69000, reason: 'Thanh toán cho đơn hàng 0VJY GZWOV3' },
];

const MOCK_WITHDRAWALS: WithdrawItem[] = [
  { id: 'w1', date: '10-08-2024 11:35', amount: 1400000, status: 'Processing', description: 'Thực hiện rút tiền vào tài khoản: STB' },
  { id: 'w2', date: '03-08-2024 19:16', amount: 500000, status: 'Success', description: 'Thực hiện rút tiền vào tài khoản: STB' },
  { id: 'w3', date: '31-07-2024 00:19', amount: 1200000, status: 'Success', description: 'Thực hiện rút tiền vào tài khoản: STB' },
  { id: 'w4', date: '29-07-2024 00:46', amount: 1000000, status: 'Success', description: 'Thực hiện rút tiền vào tài khoản: STB' },
];

// --- Components ---

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: { 
  currentPage: number; 
  totalPages: number; 
  onPageChange: (page: number) => void 
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  
  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Trước
      </button>
      
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${
            currentPage === page 
              ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
              : 'text-slate-600 hover:bg-slate-100 border border-transparent'
          }`}
        >
          {page}
        </button>
      ))}
      
      <button 
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Sau
      </button>
    </div>
  );
};

const TypeBadge = ({ type }: { type: HistoryType }) => {
  const configs = {
    Sponsorship: { label: 'Tài trợ', color: 'bg-emerald-500' },
    Selling: { label: 'Bán hàng', color: 'bg-emerald-500' },
    Buying: { label: 'Mua hàng', color: 'bg-amber-500' },
    'Top-up': { label: 'Nạp tiền', color: 'bg-emerald-500' },
    Refund: { label: 'Hoàn tiền', color: 'bg-emerald-500' },
  };

  const config = configs[type];

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase ${config.color}`}>
      {config.label}
    </span>
  );
};

const StatusBadge = ({ status }: { status: TransactionStatus }) => {
  return (
    <span className="px-3 py-1 rounded-md text-xs font-medium border bg-emerald-50 text-emerald-600 border-emerald-100">
      Hoàn thành
    </span>
  );
};

const WithdrawStatusBadge = ({ status }: { status: 'Processing' | 'Success' }) => {
  if (status === 'Processing') {
    return (
      <span className="px-2 py-1 rounded text-[10px] font-bold bg-amber-500 text-white uppercase">
        Đang xử lý
      </span>
    );
  }
  return (
    <span className="px-2 py-1 rounded text-[10px] font-bold bg-emerald-600 text-white uppercase">
      Thành công
    </span>
  );
};

const SummaryCard = ({ 
  label, 
  amount, 
  icon: Icon, 
  colorClass 
}: { 
  label: string; 
  amount: string; 
  icon: any; 
  colorClass: string;
}) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 flex-1 min-w-[280px]">
    <div className={`p-3 rounded-xl ${colorClass}`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-bold text-slate-800 tracking-tight">{amount}đ</p>
    </div>
  </div>
);

const VIETNAM_BANKS = [
  { group: 'Ngân hàng phổ biến', banks: [
    'Vietcombank (VCB)', 'BIDV', 'VietinBank', 'Agribank', 'MB Bank (MB)', 
    'Techcombank (TCB)', 'ACB', 'VPBank (VPB)', 'Sacombank (STB)', 'TPBank (TPB)'
  ]},
  { group: 'Ngân hàng khác', banks: [
    'HDBank', 'VIB', 'SeABank', 'MSB', 'SHB', 'LienVietPostBank (LPB)', 
    'Eximbank (EIB)', 'OCB', 'Nam A Bank', 'Kienlongbank', 'Viet Capital Bank', 
    'VietBank', 'Bac A Bank', 'BaoViet Bank', 'GPBank', 'OceanBank', 'CBBank', 
    'PVcomBank', 'VRB', 'IVB', 'Shinhan Bank', 'HSBC', 'Standard Chartered', 
    'Public Bank', 'Woori Bank', 'CIMB', 'HL Bank', 'UOB'
  ]}
];

interface SavedAccount {
  id: string;
  bankName: string;
  accountHolder: string;
  accountNumber: string;
}

const MOCK_SAVED_ACCOUNTS: SavedAccount[] = [
  { id: '1', bankName: 'Vietcombank (VCB)', accountHolder: 'NGUYEN VAN A', accountNumber: '1234567890' },
  { id: '2', bankName: 'Techcombank (TCB)', accountHolder: 'TRAN THI B', accountNumber: '0987654321' },
];

const WithdrawModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [selectedBank, setSelectedBank] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [saveAccount, setSaveAccount] = useState(false);

  if (!isOpen) return null;

  const handleSelectSavedAccount = (accountId: string) => {
    const account = MOCK_SAVED_ACCOUNTS.find(a => a.id === accountId);
    if (account) {
      setSelectedBank(account.bankName);
      setAccountHolder(account.accountHolder);
      setAccountNumber(account.accountNumber);
    } else {
      setSelectedBank('');
      setAccountHolder('');
      setAccountNumber('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">Yêu cầu rút tiền</h3>
        </div>
        
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="bg-emerald-50/50 p-4 rounded-lg border border-emerald-100">
            <p className="text-sm text-emerald-700 italic leading-relaxed">
              Hệ thống chỉ lưu số tài khoản cho đến khi giao dịch thành công. 
              Số tiền GD tối thiểu là 500.000 và phải là bội số của 100.000.
            </p>
          </div>

          <div className="space-y-4">
            {/* Saved Accounts Selection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Clock size={14} className="text-blue-500" />
                Tài khoản đã lưu
              </label>
              <div className="relative">
                <select 
                  onChange={(e) => handleSelectSavedAccount(e.target.value)}
                  className="w-full px-4 py-2.5 bg-blue-50/50 border border-blue-100 rounded-lg text-sm appearance-none focus:border-blue-500 outline-none transition-all pr-10 text-blue-700 font-medium"
                >
                  <option value="">-- Chọn tài khoản đã lưu --</option>
                  {MOCK_SAVED_ACCOUNTS.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {acc.bankName} - {acc.accountNumber} ({acc.accountHolder})
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="h-px bg-slate-100 my-2" />

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Số tiền</label>
              <input 
                type="number" 
                defaultValue={500000}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Tên ngân hàng</label>
              <div className="relative">
                <select 
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm appearance-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all pr-10"
                >
                  <option value="">Chọn...</option>
                  {VIETNAM_BANKS.map((group) => (
                    <optgroup key={group.group} label={group.group}>
                      {group.banks.map((bank) => (
                        <option key={bank} value={bank}>{bank}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Người thụ hưởng</label>
              <input 
                type="text" 
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
                placeholder="Nhập tên người thụ hưởng"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Số tài khoản</label>
              <input 
                type="text" 
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Nhập số tài khoản"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input 
                type="checkbox" 
                id="saveAccount"
                checked={saveAccount}
                onChange={(e) => setSaveAccount(e.target.checked)}
                className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
              />
              <label htmlFor="saveAccount" className="text-sm text-slate-600 cursor-pointer select-none">
                Lưu tài khoản này cho lần sau
              </label>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-300 transition-colors"
          >
            Đóng
          </button>
          <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm">
            Rút tiền
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('payment');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('Tất cả');
  const itemsPerPage = 10;

  const filterOptions = ['Tất cả', 'Bán hàng', 'Mua hàng', 'Reseller', 'Nạp tiền', 'Khác'];

  const totalItems = activeTab === 'payment' ? MOCK_TRANSACTIONS.length : activeTab === 'transaction' ? MOCK_HISTORY.length : MOCK_WITHDRAWALS.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  
  const currentTransactions = MOCK_TRANSACTIONS.slice(startIndex, startIndex + itemsPerPage);
  const currentHistory = MOCK_HISTORY.slice(startIndex, startIndex + itemsPerPage);
  const currentWithdrawals = MOCK_WITHDRAWALS.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm mb-12">
          <ArrowLeft size={16} />
          Về trang mua hàng
        </button>

        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Lịch sử thanh toán & Số dư</h1>
          <p className="text-slate-500 text-sm">Quản lý các khoản thanh toán, giao dịch và yêu cầu rút tiền</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-8 border-b border-slate-200 mb-8 overflow-x-auto">
          {[
            { id: 'payment', label: 'Lịch sử thanh toán' },
            { id: 'transaction', label: 'Lịch sử giao dịch' },
            { id: 'withdraw', label: 'Rút tiền' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setCurrentPage(1);
              }}
              className={`pb-4 text-sm font-semibold transition-all relative whitespace-nowrap ${
                activeTab === tab.id ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="flex flex-wrap gap-4 mb-8">
          <SummaryCard 
            label="ĐÃ RÚT" 
            amount="12,500,000" 
            icon={TrendingUp} 
            colorClass="bg-orange-50 text-orange-500" 
          />
          <SummaryCard 
            label="TỔNG TIỀN TẠM GIỮ" 
            amount="1,500,000" 
            icon={Clock} 
            colorClass="bg-blue-50 text-blue-500" 
          />
          <SummaryCard 
            label="ĐÃ HOÀN THÀNH" 
            amount="34,250,000" 
            icon={CheckCircle2} 
            colorClass="bg-emerald-50 text-emerald-500" 
          />
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          
          {/* Filters / Header */}
          {activeTab === 'withdraw' ? (
            <div className="p-6 flex justify-between items-center border-b border-slate-50">
              <h2 className="text-xl font-bold text-slate-800">Lịch sử rút tiền</h2>
              <button 
                onClick={() => setIsWithdrawModalOpen(true)}
                className="px-6 py-2 bg-emerald-600 text-white rounded-full text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Tạo yêu cầu rút tiền
              </button>
            </div>
          ) : (
            <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-50">
              <div className="relative w-full md:w-auto">
                <button 
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 w-full md:w-48 hover:border-slate-300 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Filter size={16} className="text-slate-400" />
                    {selectedFilter}
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isFilterOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setIsFilterOpen(false)}
                    />
                    <div className="absolute top-full left-0 mt-2 w-full md:w-48 bg-white border border-slate-100 rounded-xl shadow-xl z-20 overflow-hidden py-1">
                      {filterOptions.map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setSelectedFilter(option);
                            setIsFilterOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                            selectedFilter === option 
                              ? 'bg-blue-50 text-blue-600 font-semibold' 
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm mã đơn hoặc gian hàng..." 
                  className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none"
                />
              </div>
            </div>
          )}

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {activeTab === 'payment' ? (
                <>
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">NGÀY/GIỜ</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">MÃ ĐƠN HÀNG</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">SỐ TIỀN</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">LÝ DO</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">TRẠNG THÁI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {currentTransactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5 text-sm text-slate-600 font-medium">{tx.date}</td>
                        <td className="px-6 py-5 text-sm font-semibold text-blue-600 hover:underline cursor-pointer">{tx.orderCode}</td>
                        <td className="px-6 py-5 text-sm font-bold text-slate-900">{tx.amount.toLocaleString()}đ</td>
                        <td className="px-6 py-5 text-sm text-slate-700">{tx.reason}</td>
                        <td className="px-6 py-5 text-center">
                          <StatusBadge status={tx.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              ) : activeTab === 'transaction' ? (
                <>
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loại</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Số tiền</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lý do</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {currentHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5 text-sm text-slate-600 font-medium">{item.date}</td>
                        <td className="px-6 py-5">
                          <TypeBadge type={item.type} />
                        </td>
                        <td className={`px-6 py-5 text-sm font-bold ${item.amount >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>
                          {item.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-5 text-sm text-slate-700">{item.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              ) : (
                <>
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày yêu cầu</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Yêu cầu</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Số tiền</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mô tả</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {currentWithdrawals.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5 text-sm text-slate-600 font-medium">{item.date}</td>
                        <td className="px-6 py-5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase bg-emerald-600">
                            Rút tiền
                          </span>
                        </td>
                        <td className="px-6 py-5 text-sm font-bold text-slate-900">
                          {item.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-5">
                          <WithdrawStatusBadge status={item.status} />
                        </td>
                        <td className="px-6 py-5 text-sm text-slate-700">{item.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="p-6 bg-slate-50/30 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400 font-medium italic">
              Hiển thị {startIndex + 1} - {Math.min(startIndex + itemsPerPage, totalItems)} trên {totalItems} giao dịch
            </p>
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          </div>
        </div>
      </div>

      <WithdrawModal 
        isOpen={isWithdrawModalOpen} 
        onClose={() => setIsWithdrawModalOpen(false)} 
      />
    </div>
  );
}
