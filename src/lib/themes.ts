export type DashboardTheme = {
    name: string;
    imageUrl: string;
};

export const dashboardThemes: DashboardTheme[] = [
    {
        name: 'Default',
        imageUrl: '', // Will use the default CSS background
    },
    {
        name: 'Nature',
        imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=3000&auto=format&fit=crop',
    },
    {
        name: 'Sunset',
        imageUrl: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=2940&auto=format&fit=crop',
    },
    {
        name: 'Oceanic',
        imageUrl: 'https://images.unsplash.com/photo-1502657877623-f66bf489d236?q=80&w=2940&auto=format&fit=crop',
    },
    {
        name: 'Mountains',
        imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2940&auto=format&fit=crop',
    },
    {
        name: 'Abstract',
        imageUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=2854&auto=format&fit=crop',
    },
    {
        name: 'Library',
        imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2940&auto=format&fit=crop',
    },
    {
        name: 'Minimal',
        imageUrl: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=2850&auto=format&fit=crop',
    }
];
