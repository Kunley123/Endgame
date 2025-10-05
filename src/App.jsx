import { useState } from 'react';
import { language } from './language.js'
import Language from './component/language.jsx';
import { getFarewellText, getRandomWord } from './utils.js'
import { nanoid } from 'nanoid'
import { clsx } from "clsx"
import Confetti from 'react-confetti'


function App() {
  // const [word, setWord] = useState(`You win! \n Welldone🎉`);

  // State values
  const [languageList, setLanguageList] = useState(language);
  const [currentWord, setCurrentWord] = useState(() => getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState([]);


  // Derived values

  const numGuessesLeft = language.length - 1
  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length

  const isGameWon = currentWord.split("").every(letter => guessedLetters.includes(letter))

  const isGameLost = wrongGuessCount >= numGuessesLeft

  const isGameOver = isGameWon || isGameLost

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

  // Static values
  const alphabet = "abcdefghijklmnopqrstuvwxyz";


  function addGuessedLetter(letter) {
    setGuessedLetters(prevLetters => prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter])
  }

  function startNewGame() {
    setCurrentWord(getRandomWord());
    setGuessedLetters([])
  }


  const KeyboardElements = alphabet.split("").map(alphaLetter => {

    const isGuessed = guessedLetters.includes(alphaLetter)
    const isCorrect = isGuessed && currentWord.includes(alphaLetter)
    const isWrong = isGuessed && !currentWord.includes(alphaLetter)
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong
    })

    return (<button className={className} disabled={isGameOver} aria-disabled={guessedLetters.includes(alphaLetter)} aria-label={`Letter ${alphaLetter}`} onClick={() => addGuessedLetter(alphaLetter)} key={alphaLetter}>{alphaLetter.toUpperCase()}</button>)
  })



  const newGame = <button onClick={startNewGame}>New Game</button>

  const languageElements = languageList.map((lang, index) =>
    (<Language index={index} name={lang.name} key={lang.name} backgroundColor={lang.backgroundColor} color={lang.color} wrongGuessCount={wrongGuessCount} />)
  )

  const letterElement = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter)
    const letterClassName = clsx(isGameLost && !guessedLetters.includes(letter) && "missed-letter")
    return <span key={index} className={letterClassName}>{shouldRevealLetter ? letter.toUpperCase() : ""}</span>
  })

  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return <p className="farewell-message">{getFarewellText(language[wrongGuessCount - 1].name)}</p>
    }


    if (isGameWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      )
    }
    if (isGameLost) {
      return (
        <>
          <h2>
            Game Over!
          </h2>
          <p>You better start learning Assembly 🥲</p>
        </>)

    }
    return null
  }

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessIncorrect
  })

  return (
    <main>
      {isGameWon && <Confetti recycle={false} numberofPieces={1000} />}
      <header>
        <h1>Assembly: Endgame</h1>
        <p>Guess the word within 8 attempts to keep the programming world safe from Assembly</p>
      </header>
      <section className={gameStatusClass} aria-live="polite" role="status">

        {/* this is an alternative way instead of using renderGameStatus function
        
        {isGameOver ? (
          isGameWon ? (
            <>
              <h2>
                You win!
              </h2>
              <p>"Well done! 🎉"</p>
            </>
          ) : (<>
            <h2>
              Game Over!
            </h2>
            <p>You better start learning Assembly 🥲</p>
          </>)

        ) : (
          null
        )} */}


        {renderGameStatus()}

      </section>

      <section className="language-chips">
        {languageElements}
      </section>

      <section className="word">
        {letterElement}
      </section>

      {/*Combined visually-hidden aria-live region for status update*/}
      <section className="sr-only" aria-live="polite" role="status">
        <p>{currentWord.includes(lastGuessedLetter) ? `correct! The letter ${lastGuessedLetter} is in the word` : `sorry the letter${lastGuessedLetter} is not in the word`}
          You have {numGuessesLeft} left.
        </p>

        <p>current word: {currentWord.split("").map(letter => guessedLetters.includes(letter) ? letter + "." : "blank").join("")}</p>
      </section>

      <section className="keyboard">
        {KeyboardElements}
      </section>

      <section className="new-game">
        {isGameOver && newGame}
      </section>
    </main>
  )
}

export default App;