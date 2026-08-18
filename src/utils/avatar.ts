/**
 * Generates uppercase 1-2 letter initials from a full name.
 * e.g., "Manikanta Lukka" -> "ML", "Alex" -> "A", "John Doe Smith" -> "JS"
 */
export function getInitials(name: string): string {
  if (!name || typeof name !== 'string') return 'U';
  
  const trimmed = name.trim();
  if (!trimmed) return 'U';

  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  
  const firstInitial = parts[0][0] || '';
  const lastInitial = parts[parts.length - 1][0] || '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
}

/**
 * Returns a consistent luxury dark gradient background style based on a user's name or email.
 */
export function getAvatarGradient(identifier: string): string {
  const gradients = [
    'from-[#D6B36A] to-[#8C7443]', // Champagne Gold
    'from-[#20262D] to-[#12161A]', // Slate to Charcoal with gold border
    'from-[#D6B36A] via-[#E7C982] to-[#9E7E3E]', // Gold Shimmer
    'from-[#181D22] to-[#20262D]', // Graphite to Slate
    'from-[#22C55E]/80 to-[#12161A]', // Emerald Dark
    'from-[#D6B36A] to-[#20262D]' // Gold Slate
  ];

  let hash = 0;
  for (let i = 0; i < identifier.length; i++) {
    hash = identifier.charCodeAt(i) + ((hash << 5) - hash);
  }

  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
}
