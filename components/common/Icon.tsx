import React from 'react';

interface IconProps {
  className?: string;
}

export const VeylpixLogo: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 160 35"
    xmlns="http://www.w3.org/2000/svg"
  >
     <style>{`
        .logo-font {
            font-family: 'Inter', sans-serif;
            font-weight: 200;
            font-size: 32px;
            letter-spacing: 0.2em;
            text-transform: uppercase;
        }
    `}</style>
    <text x="0" y="28" className="logo-font" fill="white">VEYL</text>
    <text x="85" y="28" className="logo-font" fill="currentColor">PIX</text>
  </svg>
);


export const AnimatedVeylpixLogo: React.FC<IconProps> = ({ className }) => {
    return (
        <svg
            className={className}
            viewBox="0 0 160 40"
            xmlns="http://www.w3.org/2000/svg"
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200&display=swap');
                .anim-logo-text {
                    font-family: 'Inter', sans-serif;
                    font-weight: 200;
                    font-size: 32px;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    opacity: 0;
                    animation: fadeInLogo 0.8s ease-out forwards;
                }
                @keyframes fadeInLogo {
                    to { opacity: 1; }
                }
                @keyframes flashLogo {
                    0%, 100% { 
                        filter: drop-shadow(0 0 2px currentColor);
                    }
                    50% {
                        filter: drop-shadow(0 0 20px currentColor) drop-shadow(0 0 10px white);
                    }
                }
                .logo-group {
                    animation: flashLogo 1.2s ease-in-out forwards;
                    animation-delay: 1.0s;
                }
            `}</style>
            <g className="logo-group">
                <text x="0" y="30" className="anim-logo-text" style={{animationDelay: '0s'}} fill="white">VEYL</text>
                <text x="85" y="30" className="anim-logo-text" style={{animationDelay: '0.4s'}} fill="currentColor">PIX</text>
            </g>
        </svg>
    );
};


export const UploadIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);