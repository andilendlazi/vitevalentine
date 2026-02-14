
const Selection = () => {
  return (
    <div className="bg-stone-300 min-h-screen w-full font-DancingScript flex flex-col">
      {/* From message box */}
      <div className="bg-stone-300 py-4 w-full border-2 rounded-b-2xl flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-16 px-4">
        <h1 className="text-base sm:text-lg m-2 flex items-center">From : Andile Ntombela</h1>
        <div className="m-2">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="red"
            className="transition-transform group-hover:scale-125"
          >
            <path d="M12 21s-6.716-4.684-10-9.64C-1.19 7.054.462 2.5 5 2.5c2.54 0 4 2 4 2s1.46-2 4-2c4.539 0 6.19 4.554 3 8.86C18.716 16.315 12 21 12 21z" />
          </svg>
        </div>
        <h3 className="text-base sm:text-lg m-2">Happy Valentine's Day</h3>
      </div>

      {/* dedicated space for the message box */}
      <div className="flex-1 w-full flex flex-col justify-center px-6">
        <h1 className="text-base sm:text-xl md:text-xl lg:text-xl font-DancingScript text-center max-w-3xl mx-auto leading-relaxed">
          Happy Valentine's day My Pumpkin, I hope you have a wonderful Valentine's Day filled with love and happiness. You are an
          amazing person and I am grateful to have you in my life. Wishing you all the best on this special day and always. Ngiyafisa
          ukube losuku lanamhlanje ngabe ngili spenda nawe, ngikhumbule yonkinto ngawe, I can't wait ukuthi sishade nawe khona ngzobona
          njalo, ngikubambe nezinqa :). I don't wanna lie but you have been a blessing in my life and ngyathemba kuzoba njalo impilo yami
          yonke. Even now angikholwa ukuthi I am dating the girl i used to crush ngisafunda eSkhalisezwe, ngize ngisuke eLister ngiye
          eMasondeza ngingazi ukuthi ngyothini ngenxa yokuthi ngifuna ukudlula ngakini ngikbone. Love, Your Man.
        </h1>

        <button
          onClick={() => alert("I made this from scratch, for you sthandwa sami. I was worried that I might not be able to finish it in time but I did. I hope you like it.")}
          className="bg-red-800 hover:bg-red-900 text-white px-4 py-2 rounded-full font-semibold transition active:scale-95 mt-8 flex justify-center items-center mx-auto"
        >
          Press Me.
        </button>
      </div>

      {/* To message box */}
      <div className="bg-stone-300 py-4 w-full border-2 rounded-t-2xl flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-16 px-4">
        <h1 className="text-base m-2">To: Minenhle Dube.</h1>
        <h2 className="text-base m-2">Made with love by Andile. :)</h2>
      </div>
    </div>
  )
}

export default Selection