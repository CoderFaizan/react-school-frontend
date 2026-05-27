import { motion } from 'framer-motion'
import { Construction } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface PlaceholderPageProps {
  title: string
  description?: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex min-h-[50vh] items-center justify-center"
    >
      <Card className="glass max-w-md border-border/60 text-center">
        <CardContent className="flex flex-col items-center gap-4 p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Construction className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {description ??
                'This module UI will be built in the next phase. Dashboard is fully functional.'}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
