export function EcoTalkLogo({ className = "w-28 h-24" }) {
    return (
        <div className={`inline-flex flex-col items-center justify-center select-none ${className}`}>
            <img
            src="/images/EcoTalk_Logo.png"
            alt="EcoTalk Logo"
            className="w-full h-full object-contain"
            >
            </img>
        </div>
    );
}

export default EcoTalkLogo;