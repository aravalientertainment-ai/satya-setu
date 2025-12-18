'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Palette } from 'lucide-react';
import { dashboardThemes, type DashboardTheme } from '@/lib/themes';

interface ThemeSelectorProps {
    currentTheme: DashboardTheme;
    onThemeChange: (theme: DashboardTheme) => void;
}

export default function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="bg-card/80 backdrop-blur-sm">
                    <Palette className="h-4 w-4" />
                    <span className="sr-only">Change Theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {dashboardThemes.map((theme) => (
                    <DropdownMenuItem
                        key={theme.name}
                        onSelect={() => onThemeChange(theme)}
                    >
                        {theme.name}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
