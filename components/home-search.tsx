"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

/**
 * Recherche dès l'accueil : le visiteur tape le parfum qu'il connaît, une note
 * ou un code, et arrive sur la collection déjà filtrée.
 */
export function HomeSearch() {
  const router = useRouter()
  const [value, setValue] = useState("")

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const q = value.trim()
    router.push(q ? `/produits?q=${encodeURIComponent(q)}#parfums` : "/produits#parfums")
  }

  return (
    <form
      onSubmit={submit}
      role="search"
      className="flex items-center gap-2 rounded-full border border-[#3A2230]/20 bg-white py-1.5 pl-5 pr-1.5 shadow-[0_8px_30px_-18px_rgba(58,34,48,0.5)] focus-within:border-[#B3204B]"
    >
      <Search className="h-5 w-5 shrink-0 text-[#3A2230]/55" aria-hidden="true" />
      <label htmlFor="home-search" className="sr-only">
        Rechercher le parfum que vous aimez, une note ou un code
      </label>
      <input
        id="home-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Parfum, note ou code"
        enterKeyHint="search"
        className="min-w-0 flex-1 bg-transparent py-2 text-base text-[#3A2230] placeholder:text-[#3A2230]/50 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#3A2230] px-5 text-sm font-semibold text-white transition hover:bg-[#2A1722]"
      >
        Rechercher
      </button>
    </form>
  )
}
