// Seed configuration matching precise requirements
export const DEFAULT_USERS = [
  { username: 'admin', role: 'admin', name: 'Global Administrator' },
  { username: 'auditor1', role: 'auditor', name: 'Alice Smith' },
  { username: 'auditor2', role: 'auditor', name: 'Bob Jones' },
];

export const INITIAL_WAREHOUSES = [
  { id: 'WH-EAST-01', name: 'East Coast Fresh Hub (New York)', location: 'New York' },
  { id: 'WH-WEST-02', name: 'West Coast Fresh Hub (Los Angeles)', location: 'Los Angeles' },
  { id: 'WH-CENTRAL-03', name: 'Midwest Regional Hub (Chicago)', location: 'Chicago' },
];

export const INITIAL_INVENTORY = [
  { sku: 'AP-ORG-01', name: 'Organic Honeycrisp Apples', warehouseId: 'WH-EAST-01', shelf: 'Cold Room 1-Aisle A-Shelf 2', quantity: 250 },
  { sku: 'BA-CAV-02', name: 'Cavendish Bananas Premium', warehouseId: 'WH-EAST-01', shelf: 'Aisle B-Bay 12-Shelf 1', quantity: 400 },
  { sku: 'AV-HAS-03', name: 'Hass Avocados (Ready to Eat)', warehouseId: 'WH-WEST-02', shelf: 'Aisle B-Bay 14-Shelf 3', quantity: 180 },
  { sku: 'SP-BAB-04', name: 'Baby Spinach Pre-washed', warehouseId: 'WH-WEST-02', shelf: 'Cold Room 2-Aisle C-Shelf 1', quantity: 120 },
  { sku: 'TO-ROM-05', name: 'Roma Tomatoes Bulk', warehouseId: 'WH-CENTRAL-03', shelf: 'Aisle A-Bay 04-Shelf 4', quantity: 300 },
];

export function seedLocalStorage() {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem('warehouses')) {
    localStorage.setItem('warehouses', JSON.stringify(INITIAL_WAREHOUSES));
  }
  if (!localStorage.getItem('inventory')) {
    localStorage.setItem('inventory', JSON.stringify(INITIAL_INVENTORY));
  }
  if (!localStorage.getItem('audits')) {
    const initialAudits = [
      {
        id: 'AUD-001',
        warehouseId: 'WH-EAST-01',
        assignedTo: 'auditor1',
        status: 'pending', // pending, completed
        createdAt: '2026-06-27T10:00:00.000Z',
      }
    ];
    localStorage.setItem('audits', JSON.stringify(initialAudits));
  }
  if (!localStorage.getItem('auditSnapshots')) {
    const initialSnapshots = [
      {
        auditId: 'AUD-001',
        items: [
          { sku: 'AP-ORG-01', name: 'Organic Honeycrisp Apples', shelf: 'Cold Room 1-Aisle A-Shelf 2', expected: 250 },
          { sku: 'BA-CAV-02', name: 'Cavendish Bananas Premium', shelf: 'Aisle B-Bay 12-Shelf 1', expected: 400 }
        ]
      }
    ];
    localStorage.setItem('auditSnapshots', JSON.stringify(initialSnapshots));
  }
  if (!localStorage.getItem('auditResults')) {
    // Empty initially, populated on auditor submission
    localStorage.setItem('auditResults', JSON.stringify([]));
  }
}
