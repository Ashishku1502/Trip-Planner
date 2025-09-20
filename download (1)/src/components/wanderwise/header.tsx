import { MapPinned } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  const scrollToForm = () => {
    const formElement = document.getElementById('form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-card/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 border-b">
      <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
        <MapPinned className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold font-headline text-foreground">WanderWise</span>
      </Link>
      <div className="ml-auto">
        <Button onClick={scrollToForm} variant="default">Get Started</Button>
      </div>
    </header>
  );
}
