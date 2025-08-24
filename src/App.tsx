import { useState } from 'react';
import { LandingPage } from '@/components/LandingPage';
import { ImageGenerator } from '@/components/ImageGenerator';
import {Toaster} from "sonner";

type Page = 'landing' | 'generator';

function App() {
    const [currentPage, setCurrentPage] = useState<Page>('landing');

    return (
        <>
            {currentPage === 'landing' && (
                <LandingPage onGetStarted={() => setCurrentPage('generator')} />
            )}

            {currentPage === 'generator' && (
                <ImageGenerator onBack={() => setCurrentPage('landing')} />
            )}

            <Toaster />
        </>
    );
}

export default App;