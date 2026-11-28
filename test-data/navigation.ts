export interface NavLink {
    name: string;
    path: string;
}

export const navLinks: NavLink[] = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
    { name: 'Sign in', path: '/auth/login' },
];