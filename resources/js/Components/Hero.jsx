export default function Hero() {
    return (
        <div className="w-full max-w-7xl mx-auto mt-12 flex h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
            {/* THEN Section */}
            <div
                className="flex-1 relative flex items-center justify-center bg-cover bg-center group cursor-pointer"
                style={{ backgroundImage: "url('/images/then.jpeg')" }}
                >
                {/* Dark overlay for the text readability */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300"></div>
                <h2 className="relative text-white text-4xl md:text-5xl font-black tracking-widest z-10 drop-shadow-md">
                    THEN
                </h2>
            </div>

            {/* NOW Section */}
            <div
                className="flex-1 relative flex items-center justify-center bg-cover bg-center group cursor-pointer border-x-4 border-white"
                style={{ backgroundImage: "url('/images/now.jpeg')" }}
            >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300"></div>
                <h2 className="relative text-white text-4xl md:text-5xl font-black tracking-widest z-10 drop-shadow-md">
                    NOW
                </h2>
            </div>

            {/* FUTURE Section */}
            <div
                className="flex-1 relative flex items-center justify-center bg-cover bg-center group cursor-pointer"
                style={{ backgroundImage: "url('/images/future.jpeg')" }}
            >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300"></div>
                <h2 className="relative text-white text-4xl md:text-5xl font-black tracking-widest z-10 drop-shadow-md">
                    FUTURE
                </h2>
            </div>
        </div>
    );
}