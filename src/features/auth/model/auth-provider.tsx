import type { Session } from "@supabase/supabase-js"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  createContext,
  type ReactNode,
  startTransition,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"

import { getSession, signOut } from "@/features/auth/services/auth-service"
import { supabase } from "@/shared/lib/supabase"

type AuthContextValue = {
  isLoading: boolean
  session: Session | null
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient()
  const [session, setSession] = useState<Session | null>(null)
  const [isSessionBootstrapping, setIsSessionBootstrapping] = useState(true)

  const sessionQuery = useQuery({
    queryKey: ["auth", "session"],
    queryFn: getSession,
  })

  useEffect(() => {
    if (sessionQuery.isFetched) {
      startTransition(() => {
        setSession(sessionQuery.data ?? null)
        setIsSessionBootstrapping(false)
      })
    }
  }, [sessionQuery.data, sessionQuery.isFetched])

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      startTransition(() => {
        setSession(nextSession)
        setIsSessionBootstrapping(false)
      })

      queryClient.setQueryData(["auth", "session"], nextSession)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [queryClient])

  // Le cache des requetes n'est pas cloisonne par compte : sans cette purge,
  // la connexion suivante relirait les donnees du compte precedent (par
  // exemple une liste d'espaces vide qui renvoie vers /welcome). L'effet
  // s'execute apres le demontage des ecrans proteges : aucune requete n'est
  // relancee sans jeton.
  //
  // Seulement a la sortie d'un compte : au demarrage, `session` vaut `null`
  // avant meme la lecture de la session, et purger a ce moment annulait les
  // requetes des pages publiques en cours (l'apercu d'une invitation restait
  // en chargement sans fin).
  const userId = session?.user.id ?? null
  const previousUserId = useRef<string | null>(null)

  useEffect(() => {
    if (previousUserId.current && !userId) {
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== "auth",
      })
    }
    previousUserId.current = userId
  }, [queryClient, userId])

  const signOutMutation = useMutation({
    mutationFn: signOut,
    onSuccess: async () => {
      startTransition(() => {
        setSession(null)
      })

      await queryClient.invalidateQueries({ queryKey: ["auth", "session"] })
    },
  })

  const value = useMemo<AuthContextValue>(
    () => ({
      isLoading: isSessionBootstrapping || sessionQuery.isLoading,
      session,
      signOut: async () => {
        await signOutMutation.mutateAsync()
      },
    }),
    [isSessionBootstrapping, session, sessionQuery.isLoading, signOutMutation]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }

  return context
}
