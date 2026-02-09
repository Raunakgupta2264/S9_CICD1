/**
 * Offers / Coupons with terms & conditions.
 * type: 'percent' | 'fixed'
 * value: number (e.g. 10 for 10% or ₹500 for fixed)
 * minOrder: minimum cart total in ₹ to apply
 * maxDiscount: for percent type, cap in ₹ (optional)
 */
export const offers = [
    {
        id: 'WELCOME10',
        code: 'WELCOME10',
        title: 'Welcome Offer',
        description: '10% off on your first order',
        type: 'percent',
        value: 10,
        minOrder: 1999,
        maxDiscount: 2000,
        terms: [
            'Valid only for first-time customers on orders above ₹1,999.',
            'Maximum discount capped at ₹2,000.',
            'Cannot be combined with any other offer or coupon.',
            'Offer valid on full-price items only; excludes already discounted products.',
            'ShipKart reserves the right to modify or withdraw this offer without prior notice.'
        ],
        validUntil: null
    },
    {
        id: 'FLAT500',
        code: 'FLAT500',
        title: 'Flat ₹500 Off',
        description: 'Get ₹500 off on orders above ₹3,999',
        type: 'fixed',
        value: 500,
        minOrder: 3999,
        terms: [
            'Minimum order value of ₹3,999 required.',
            'Discount of ₹500 will be applied at checkout.',
            'One-time use per customer. Cannot be clubbed with other coupons.',
            'Valid on all categories unless otherwise specified.',
            'Offer may be withdrawn in case of misuse or abuse.'
        ],
        validUntil: null
    },
    {
        id: 'SAVE20',
        code: 'SAVE20',
        title: 'Mega Sale – 20% Off',
        description: '20% off on orders above ₹5,999',
        type: 'percent',
        value: 20,
        minOrder: 5999,
        maxDiscount: 3000,
        terms: [
            'Applicable on cart value of ₹5,999 or more.',
            'Maximum discount of ₹3,000 per order.',
            'Not valid on gift cards, combos, or flash sale items.',
            'Single use per user. Terms subject to change.',
            'In case of conflict, ShipKart’s decision shall be final.'
        ],
        validUntil: null
    },
    {
        id: 'FREESHIP',
        code: 'FREESHIP',
        title: 'Free Shipping',
        description: 'Free delivery on orders above ₹999',
        type: 'shipping',
        value: 0,
        minOrder: 999,
        terms: [
            'Free standard shipping on orders of ₹999 and above.',
            'Applicable only to standard delivery; express delivery charges may apply.',
            'Valid for delivery within India (excluding remote areas).',
            'Cannot be combined with other shipping offers.',
            'Delivery timelines are subject to logistics and location.'
        ],
        validUntil: null
    }
];

/**
 * Find offer by code (case-insensitive). Returns null if not found or invalid.
 */
export const getOfferByCode = (code) => {
    if (!code || typeof code !== 'string') return null;
    const normalized = code.trim().toUpperCase();
    return offers.find((o) => o.code.toUpperCase() === normalized) || null;
};

/**
 * Calculate discount amount for a given offer and cart total.
 */
export const calculateDiscount = (offer, cartTotal) => {
    if (!offer || cartTotal < (offer.minOrder || 0)) return 0;
    if (offer.type === 'percent') {
        const discount = Math.round((cartTotal * offer.value) / 100);
        const cap = offer.maxDiscount ?? Infinity;
        return Math.min(discount, cap);
    }
    if (offer.type === 'fixed') return Math.min(offer.value, cartTotal);
    if (offer.type === 'shipping') return 0; // Could integrate with actual shipping cost
    return 0;
};
