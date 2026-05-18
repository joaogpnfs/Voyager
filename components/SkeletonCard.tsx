interface SkeletonCardProps {
  lines?: number
}

export default function SkeletonCard({ lines = 3 }: SkeletonCardProps) {
  return (
    <div className="glass rounded-2xl p-5 space-y-3">
      <div className="h-5 rounded-lg bg-[hsl(var(--fg)/0.07)] animate-pulse w-2/3" />
      {lines >= 2 && <div className="h-4 rounded-lg bg-[hsl(var(--fg)/0.05)] animate-pulse w-full" />}
      {lines >= 3 && <div className="h-4 rounded-lg bg-[hsl(var(--fg)/0.05)] animate-pulse w-4/5" />}
    </div>
  )
}
