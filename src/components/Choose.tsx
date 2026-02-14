{/*import heart from "../assets/heart.png"*/}

import { useNavigate } from "react-router-dom";

const Choose = () =>{
    const navigate = useNavigate();

    return (
        <div className="bg-stone-300 min-h-screen w-full flex flex-col">
            <header className="bg-stone-200 w-full border-b-2 border-black flex justify-center items-center py-3">
                <h1 className="text-lg sm:text-2xl">Happy Valentine's Day</h1>
            </header>

            {/* card div */}
            <main className="bg-stone-200 flex-1 w-full flex items-start justify-center px-4 py-8">
                <div className="max-w-3xl w-full text-center">
                    <h1 className="text-2xl sm:text-4xl md:text-6xl font-semibold mt-6 sm:mt-12">
                        Will you be my valentine?
                    </h1>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 mt-6 sm:mt-10">
                        <button onClick={() => navigate('/selection')} className="flex items-center justify-center w-40 sm:w-48 gap-2 bg-red-800 hover:bg-red-900 text-white px-4 py-3 rounded-full font-semibold transition active:scale-95 mx-auto">
                            Yes
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="white"
                                className="transition-transform"
                            >
                                <path d="M12 21s-6.716-4.684-10-9.64C-1.19 7.054.462 2.5 5 2.5c2.54 0 4 2 4 2s1.46-2 4-2c4.539 0 6.19 4.554 3 8.86C18.716 16.315 12 21 12 21z" />
                            </svg>
                        </button>

                        <button
                            onClick={() => alert("Please note that you cannot select this option.")}
                            className="flex items-center justify-center w-40 sm:w-48 gap-2 bg-red-800 hover:bg-red-900 text-white px-4 py-3 rounded-full font-semibold transition active:scale-95 mx-auto"
                        >
                            No
                        </button>
                    </div>
                </div>
            </main>

            <footer className="bg-stone-200 w-full border-t-2 border-black flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 py-3">
                <h1 className="text-base sm:text-2xl font-Quintessential">Love You Always</h1>
                <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="red"
                    className="transition-transform"
                >
                    <path d="M12 21s-6.716-4.684-10-9.64C-1.19 7.054.462 2.5 5 2.5c2.54 0 4 2 4 2s1.46-2 4-2c4.539 0 6.19 4.554 3 8.86C18.716 16.315 12 21 12 21z" />
                </svg>
                <h3 className="text-base sm:text-2xl">14 Feb 2026</h3>
            </footer>
        </div>
    )

}

export default Choose