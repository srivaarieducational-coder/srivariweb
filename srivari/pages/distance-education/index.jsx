import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function DistanceEducationRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/colleges?stream=distance')
  }, [router])

  return null
}
