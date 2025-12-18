import Link from 'next/link';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/" className={cn("text-2xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground", className)}>
      SATYASETU
    </Link>
  );
};

export default Logo;
