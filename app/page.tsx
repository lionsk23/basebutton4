import { getFrameMetadata } from '@coinbase/onchainkit/frame';
import type { Metadata } from 'next';
import LandingPage from './components/LandingPage';

const frameMetadata = getFrameMetadata({
    buttons: [
        {
            label: 'Get Wish 🔮',
        },
    ],
    image: {
        src: 'https://basedwishes.vercel.app/hero.png',
        aspectRatio: '1:1',
    },
    postUrl: 'https://basedwishes.vercel.app/api/frame',
});

export const metadata: Metadata = {
    title: 'Based Wishes',
    description: 'Daily dose of optimism on Base.',
    other: {
        ...frameMetadata,
    },
};

export default function Page() {
    return <LandingPage />;
}
