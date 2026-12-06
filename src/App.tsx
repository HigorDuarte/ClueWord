import styles from "./app.module.css"

import { useCallback, useEffect, useRef, useState } from "react"

import { WORDS, type Challenge } from "./utils/words"

import { Header } from "./components/Header"
import { Tip } from "./components/Tip"
import { Letter } from "./components/Letter"
import { Input } from "./components/Input"
import { Button } from "./components/Button"
import { LettersUsed, type LettersUsedProps } from "./components/LettersUsed"

const ATTEMPTS_MARGIN = 3
function getRandomChallenge(): Challenge {
  const index = Math.floor(Math.random() * WORDS.length)
  return WORDS[index]
}

export function App() {
  const [score, setScore] = useState(0)
  const [letter, setLetter] = useState("")
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([])
  const [challenge, setChallenge] = useState<Challenge | null>(() => getRandomChallenge())

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [letter])

  function handleRestart() {
    setChallenge(getRandomChallenge())
    setLettersUsed([])
    setScore(0)
    setLetter("")
  }

  function handleRestartGame() {
    const isConfirmed = window.confirm(`Tem certeza que quer reiniciar?`)

    if (isConfirmed) {
      handleRestart()
    }
  }

  function handleConfirm() {
    if (!challenge) {
      return null
    }

    if (!letter.trim()) {
      return alert("Digite uma letra!")
    }

    const value = letter.toUpperCase()
    const exists = lettersUsed.find((used) => used.value.toUpperCase() === value)

    if (exists) {
      setLetter("")
      return alert(`Você já utilizou a letra ${value}`)
    }

    const hits = challenge.word
      .toUpperCase()
      .split("")
      .filter((char) => char === value).length

    const correct = hits > 0
    const currentScore = score + hits

    setLettersUsed((prevState) => [...prevState, { value, correct }])
    setScore(currentScore)
    setLetter("")
  }

  const endGame = useCallback((message: string) => {
    alert(message)
    handleRestart()
  }, [])

  useEffect(() => {
    if (!challenge) return

    setTimeout(() => {
      if (score === challenge.word.length) {
        return endGame("Parabens, você descobriu a palavra.")
      }

      const attemptLimit = challenge.word.length + ATTEMPTS_MARGIN

      if (lettersUsed.length === attemptLimit) {
        return endGame("Que pena, você usou todas as tentativas")
      }
    }, 0)
  }, [score, lettersUsed.length, challenge, endGame])


  if (!challenge) {
    return null
  }

  return (
    <div className={styles.container}>
      <main>
        <Header
          current={lettersUsed.length} 
          max={challenge.word.length + ATTEMPTS_MARGIN} 
          onRestart={handleRestartGame} />

        <Tip tip={challenge.tip} />

        <div className={styles.word}>
          {challenge.word.split("").map((letter, index) => {
            const letterUsed = lettersUsed.find(
              (used) => used.value.toUpperCase() === letter.toUpperCase()
            )
            console.log(letterUsed)
            return (
              <Letter
                key={index}
                value={letterUsed?.value}
                color={letterUsed?.correct ? "correct" : "default"}
              />
            )
          })}
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
          <Input
            ref={inputRef}
            autoFocus={true}
            maxLength={1}
            placeholder="?"
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
          />

          <Button title="Confirmar" onClick={handleConfirm}
          />
        </div>

        <LettersUsed data={lettersUsed} />
      </main>
    </div>
  )
}

export default App
