"use client"

import { createContext, useCallback, useContext, useState } from "react"
import EnrollModal from "./EnrollModal"

const EnrollContext = createContext({ openEnroll: () => {} })

export function EnrollProvider({ children }) {
  const [state, setState] = useState({ open: false, track: "ai", key: 0 })

  const openEnroll = useCallback((track) => {
    setState((s) => ({ open: true, track: track || "ai", key: s.key + 1 }))
  }, [])
  const closeEnroll = useCallback(() => setState((s) => ({ ...s, open: false })), [])

  return (
    <EnrollContext.Provider value={{ openEnroll }}>
      {children}
      <EnrollModal key={state.key} open={state.open} initialTrack={state.track} onClose={closeEnroll} />
    </EnrollContext.Provider>
  )
}

export const useEnroll = () => useContext(EnrollContext)

export function EnrollButton({ track, className = "btn btn-primary", children }) {
  const { openEnroll } = useEnroll()
  return (
    <button type="button" className={className} onClick={() => openEnroll(track)}>
      {children}
    </button>
  )
}
