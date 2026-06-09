/**
 * Format price from paise to INR display format
 */
export function formatPrice(paise: number): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rupees);
}

/**
 * Calculate discount percentage
 */
export function calcDiscount(basePrice: number, salePrice: number): number {
  if (!salePrice || salePrice >= basePrice) return 0;
  return Math.round(((basePrice - salePrice) / basePrice) * 100);
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

/**
 * Generate slug from text
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Format date for display
 */
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

/**
 * Format relative time
 */
export function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
    }
  }

  return 'just now';
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Class name merger
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Get order status color
 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    placed: 'text-warm-gray',
    confirmed: 'text-gold',
    processing: 'text-gold-light',
    shipped: 'text-blue-600',
    out_for_delivery: 'text-blue-500',
    delivered: 'text-sage',
    cancelled: 'text-rose',
    returned: 'text-rose',
  };
  return colors[status] || 'text-warm-gray';
}

/**
 * Get order status label
 */
export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    placed: 'Order Placed',
    confirmed: 'Confirmed',
    processing: 'Processing',
    shipped: 'Shipped',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    returned: 'Returned',
  };
  return labels[status] || status;
}

/**
 * Available sizes
 */
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'] as const;

/**
 * Available colors with hex values
 */
export const COLORS = [
  { name: 'Red', hex: '#C62828' },
  { name: 'Maroon', hex: '#6B1C2A' },
  { name: 'Blue', hex: '#1565C0' },
  { name: 'Navy', hex: '#0D2137' },
  { name: 'Green', hex: '#2E7D32' },
  { name: 'Emerald', hex: '#00695C' },
  { name: 'Pink', hex: '#E91E6C' },
  { name: 'Yellow', hex: '#F9A825' },
  { name: 'Orange', hex: '#EF6C00' },
  { name: 'Purple', hex: '#6A1B9A' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#212121' },
  { name: 'Cream', hex: '#FBF7F0' },
  { name: 'Beige', hex: '#F5F0E8' },
  { name: 'Gold', hex: '#B8860B' },
  { name: 'Teal', hex: '#00838F' },
  { name: 'Peach', hex: '#FFAB91' },
  { name: 'Lavender', hex: '#CE93D8' },
  { name: 'Sage', hex: '#8B9A7B' },
  { name: 'Coral', hex: '#FF7043' },
] as const;

/**
 * Product categories
 */
export const CATEGORIES = [
  { name: 'Kurtis', slug: 'kurtis', icon: '👗' },
  { name: 'Pajama Sets', slug: 'pajama-sets', icon: '🩳' },
  { name: 'Suit Sets', slug: 'suit-sets', icon: '👔' },
  { name: 'Sarees', slug: 'sarees', icon: '🥻' },
  { name: 'Co-ord Sets', slug: 'co-ord-sets', icon: '✨' },
  { name: 'Bottom Wear', slug: 'bottom-wear', icon: '👖' },
  { name: 'Festive Wear', slug: 'festive-wear', icon: '🎉' },
  { name: 'Daily Wear', slug: 'daily-wear', icon: '☀️' },
  { name: 'Plus Size', slug: 'plus-size', icon: '💖' },
  { name: 'New Arrivals', slug: 'new-arrivals', icon: '🆕' },
] as const;
