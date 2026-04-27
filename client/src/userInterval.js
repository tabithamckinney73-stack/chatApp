import { useEffect, useRef } from "react"

export const useInterval = (callback, delay) => {
  const callbackRef = useRef(null)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    const tick = () => {
      if (callbackRef.current) {
        callbackRef.current()
      }
    }
    if (delay !== null) {
      let interval = setInterval(tick, delay)
      return () => clearInterval(interval)
    }
  }, [delay])
  
}