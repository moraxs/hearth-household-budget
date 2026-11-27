// Hearth seed data: one invented household, the Riveras — two adults and
// one child — and their November 2026 money, in US dollars. Every figure
// on the dashboard is derived from these rows, so the site always adds up:
// income minus outgoings is the money left, and each category's spent
// total is the sum of its transactions.

export const HOUSEHOLD = {
  name: 'The Rivera household',
  members: 'Maya, Jon & Leo (age 9)',
  month: 'November 2026',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1e5c46', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#5b8c5a', budget: 650 },
  { id: 'dining', label: 'Dining out', color: '#e8a13a', budget: 220 },
  { id: 'transport', label: 'Transport', color: '#4a7fa5', budget: 310 },
  { id: 'utilities', label: 'Utilities', color: '#7a6aa8', budget: 240 },
  { id: 'kids', label: 'Kids & school', color: '#d97b54', budget: 380 },
  { id: 'health', label: 'Health', color: '#c45a7a', budget: 180 },
  { id: 'fun', label: 'Fun & streaming', color: '#8a6d3b', budget: 150 },
  { id: 'clothing', label: 'Clothing', color: '#6b7f7a', budget: 120 },
  { id: 'savings', label: 'Savings', color: '#2e7d6b', budget: 800 },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', payee: 'Maple Court Apartments', category: 'housing', amount: -1850, note: 'November rent' },
  { id: 't02', date: '2026-11-01', payee: 'Payroll — Maya', category: 'income', amount: 2950, note: 'Take-home pay' },
  { id: 't03', date: '2026-11-01', payee: 'Auto-transfer to savings', category: 'savings', amount: -800, note: 'Pay-yourself-first transfer' },
  { id: 't04', date: '2026-11-02', payee: 'Shell — fuel', category: 'transport', amount: -52, note: '' },
  { id: 't05', date: '2026-11-03', payee: 'Whole Foods', category: 'groceries', amount: -148, note: 'Weekly shop' },
  { id: 't06', date: '2026-11-04', payee: 'Riverside School', category: 'kids', amount: -120, note: 'School lunches, November' },
  { id: 't07', date: '2026-11-05', payee: 'Taco truck', category: 'dining', amount: -24, note: 'Friday treat' },
  { id: 't08', date: '2026-11-06', payee: 'City Power & Light', category: 'utilities', amount: -86, note: 'Electricity' },
  { id: 't09', date: '2026-11-07', payee: 'Metro card top-up', category: 'transport', amount: -68, note: '' },
  { id: 't10', date: '2026-11-07', payee: 'Freelance — Jon', category: 'income', amount: 650, note: 'Weekend design work' },
  { id: 't11', date: '2026-11-08', payee: 'Corner Pharmacy', category: 'health', amount: -42, note: 'Prescriptions' },
  { id: 't12', date: '2026-11-09', payee: "Trader Joe's", category: 'groceries', amount: -96, note: 'Weekly shop' },
  { id: 't13', date: '2026-11-09', payee: 'Kids Outfitters', category: 'clothing', amount: -64, note: "Leo's winter shoes" },
  { id: 't14', date: '2026-11-10', payee: 'Northlink Internet', category: 'utilities', amount: -62, note: 'Broadband' },
  { id: 't15', date: '2026-11-11', payee: 'Ms. Alvarez — piano', category: 'kids', amount: -90, note: "Leo's lessons" },
  { id: 't16', date: '2026-11-12', payee: 'Luigi’s Pizza', category: 'dining', amount: -46, note: 'Family pizza night' },
  { id: 't17', date: '2026-11-13', payee: 'Riverside Cinema', category: 'fun', amount: -38, note: 'Movie night' },
  { id: 't18', date: '2026-11-14', payee: 'Costco', category: 'groceries', amount: -132, note: 'Bulk shop' },
  { id: 't19', date: '2026-11-15', payee: 'Payroll — Jon', category: 'income', amount: 2950, note: 'Take-home pay' },
  { id: 't20', date: '2026-11-15', payee: 'StreamBox', category: 'fun', amount: -18, note: 'Monthly subscription' },
  { id: 't21', date: '2026-11-15', payee: 'Shell — fuel', category: 'transport', amount: -48, note: '' },
  { id: 't22', date: '2026-11-16', payee: 'Sakura Sushi', category: 'dining', amount: -68, note: 'Date night' },
  { id: 't23', date: '2026-11-17', payee: 'Play & Learn Sports', category: 'kids', amount: -78, note: 'Soccer gear' },
  { id: 't24', date: '2026-11-18', payee: 'City Water', category: 'utilities', amount: -50, note: 'Water bill' },
  { id: 't25', date: '2026-11-19', payee: 'Downtown parking', category: 'transport', amount: -22, note: '' },
  { id: 't26', date: '2026-11-20', payee: 'Bright Smile Dental', category: 'health', amount: -54, note: 'Check-up copay' },
  { id: 't27', date: '2026-11-20', payee: 'Savings interest', category: 'income', amount: 300, note: 'High-yield account' },
  { id: 't28', date: '2026-11-21', payee: 'Farmers market', category: 'groceries', amount: -58, note: 'Saturday market' },
  { id: 't29', date: '2026-11-21', payee: 'The Toy Chest', category: 'fun', amount: -46, note: 'Board game' },
  { id: 't30', date: '2026-11-22', payee: 'Book Nook', category: 'kids', amount: -54, note: 'School books' },
  { id: 't31', date: '2026-11-23', payee: 'Corner Café', category: 'dining', amount: -18, note: 'Coffee with friends' },
  { id: 't32', date: '2026-11-24', payee: 'Shell — fuel', category: 'transport', amount: -44, note: '' },
  { id: 't33', date: '2026-11-25', payee: 'Whole Foods', category: 'groceries', amount: -78, note: 'Thanksgiving shop' },
  { id: 't34', date: '2026-11-26', payee: 'Corner Bakery', category: 'dining', amount: -30, note: 'Thanksgiving pies' },
  { id: 't35', date: '2026-11-26', payee: 'Riverside Cinema', category: 'fun', amount: -26, note: 'Matinee tickets' },
  { id: 't36', date: '2026-11-27', payee: 'Bridge toll', category: 'transport', amount: -30, note: '' },
];

// Spending (excluding the savings transfer) for the last six months, so
// the comparison chart has something real to show. November is the sum
// of this month's outgoings above, minus savings.
export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 6850, spent: 3420 },
  { month: 'Jul', income: 6850, spent: 3580 },
  { month: 'Aug', income: 6850, spent: 3310 },
  { month: 'Sep', income: 6850, spent: 3740 },
  { month: 'Oct', income: 6850, spent: 3590 },
  { month: 'Nov', income: 6850, spent: 3640 },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent — Maple Court', amount: 1850, due: '1st', paid: true },
  { id: 'b2', name: 'City Power & Light', amount: 86, due: '6th', paid: true },
  { id: 'b3', name: 'Metro card', amount: 68, due: '7th', paid: true },
  { id: 'b4', name: 'Northlink Internet', amount: 62, due: '10th', paid: true },
  { id: 'b5', name: 'Piano lessons', amount: 90, due: '11th', paid: true },
  { id: 'b6', name: 'StreamBox', amount: 18, due: '15th', paid: true },
  { id: 'b7', name: 'Home insurance', amount: 145, due: '28th', paid: false },
  { id: 'b8', name: 'Riverside Gym', amount: 45, due: '30th', paid: false },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Family car fund', target: 12000, saved: 7450, note: 'A used seven-seater by June 2027' },
  { id: 'g2', name: 'Emergency cushion', target: 9000, saved: 6300, note: 'Three months of essentials' },
  { id: 'g3', name: 'Summer trip — coast', target: 2400, saved: 980, note: 'A week by the sea in July' },
];
