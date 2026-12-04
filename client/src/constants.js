export const REGIONS = [
  'Gilgit-Baltistan',
  'Punjab',
  'Khyber Pakhtunkhwa',
  'Sindh',
  'Balochistan',
  'Azad Kashmir',
  'Islamabad',
];

export const TOKEN_KEY = 'triptales_token';
export const USER_KEY = 'triptales_user';

export const formatPKR = (n) => `Rs ${Number(n || 0).toLocaleString('en-PK')}`;
