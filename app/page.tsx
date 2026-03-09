import dynamic from 'next/dynamic'

// Render only on client to avoid localStorage hydration mismatch
const QuestApp = dynamic(() => import('@/components/QuestApp'), { ssr: false })

export default function Page() {
  return <QuestApp />
}
