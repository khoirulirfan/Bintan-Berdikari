import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  titleClass?: string
  className?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  titleClass,
  className,
}: SectionHeadingProps) {
  return (
    <div id={id} className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <p className="eyebrow mb-3">{eyebrow}</p>
      )}
      <h2 className={cn('heading-section text-charcoal mb-4', titleClass)}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          'font-sans text-base md:text-lg text-charcoal-muted leading-relaxed',
          align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
        )}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
