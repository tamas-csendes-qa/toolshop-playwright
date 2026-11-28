export interface Category {
    name: string;
    path: string;
}

export const categories: Category[] = [
    { name: 'Hand Tools', path: '/category/hand-tools' },
    { name: 'Power Tools', path: '/category/power-tools' },
    { name: 'Other', path: '/category/other' },
    { name: 'Special Tools', path: '/category/special-tools' },
    { name: 'Rentals', path: '/rentals' },
];