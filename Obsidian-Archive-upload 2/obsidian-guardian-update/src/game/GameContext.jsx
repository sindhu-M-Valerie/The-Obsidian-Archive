import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { clueById, clues, roomByScene, rooms } from './clues'

const STORAGE_KEY = 'obsidian-archive-clues-v1'
const GameContext = createContext(null)

function loadFound() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return new Set(Array.isArray(saved) ? saved.filter((id) => clueById[id]) : [])
  } catch {
    return new Set()
  }
}

function saveFound(found) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...found]))
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); progress just won't persist.
  }
}

export function roomProgress(found, scene) {
  const inRoom = clues.filter((clue) => clue.room === scene)
  return { found: inRoom.filter((clue) => found.has(clue.id)).length, total: inRoom.length }
}

export function nextRoom(scene) {
  const index = rooms.findIndex((room) => room.scene === scene)
  return rooms[(index + 1) % rooms.length]
}

export function GameProvider({ children }) {
  const [found, setFound] = useState(loadFound)
  const [notice, setNotice] = useState(null)
  const [hint, setHint] = useState(null)
  const hintTimer = useRef(0)
  const noticeId = useRef(0)

  const foundRef = useRef(found)

  const discover = useCallback((id) => {
    const clue = clueById[id]
    if (!clue || foundRef.current.has(id)) return
    const next = new Set(foundRef.current)
    next.add(id)
    foundRef.current = next
    saveFound(next)
    setFound(next)

    const room = roomProgress(next, clue.room)
    setHint((current) => (current?.id === id ? null : current))
    const kind = next.size === clues.length
      ? 'case'
      : room.found === room.total
        ? 'room'
        : 'clue'
    noticeId.current += 1
    setNotice({
      key: noticeId.current,
      kind,
      label: clue.label,
      room: roomByScene[clue.room].name,
      next: nextRoom(clue.room).name,
      count: next.size,
    })
  }, [])

  // The guardian points to the next clue still hidden in this room.
  const requestHint = useCallback((scene) => {
    const missing = clues.find((clue) => clue.room === scene && !foundRef.current.has(clue.id))
    const text = missing
      ? missing.hint
      : `Every clue in ${roomByScene[scene].name} is found. The trail leads on to ${nextRoom(scene).name}.`
    noticeId.current += 1
    setHint({ key: noticeId.current, id: missing?.id ?? null, text, scene })
    window.clearTimeout(hintTimer.current)
    hintTimer.current = window.setTimeout(() => setHint(null), 10000)
  }, [])

  const reset = useCallback(() => {
    const empty = new Set()
    foundRef.current = empty
    saveFound(empty)
    setFound(empty)
    setNotice(null)
  }, [])

  const value = useMemo(
    () => ({
      found,
      total: clues.length,
      discover,
      reset,
      notice,
      clearNotice: () => setNotice(null),
      isFound: (id) => found.has(id),
      hint,
      requestHint,
      clearHint: () => setHint(null),
      isHinted: (id) => hint?.id === id,
    }),
    [found, discover, reset, notice, hint, requestHint],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const value = useContext(GameContext)
  if (!value) throw new Error('useGame must be used inside GameProvider')
  return value
}
