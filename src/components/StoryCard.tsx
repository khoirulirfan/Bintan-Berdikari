import Link from 'next/link'
import Image from 'next/image'
import { Clock, ArrowRight } from 'lucide-react'
import type { Story } from '@/types'
import { categoryLabels, categoryColors, formatDate, readingTimeText } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface StoryCardProps {
  story: Story
  variant?: 'default' | 'featured' | 'compact'
  className?: string
}

export function StoryCard({ story, variant = 'default', className }: StoryCardProps) {
  if (variant === 'featured') {
    return (
      <Link
        href={`/stories/${story.slug}`}
        className={cn('group block relative overflow-hidden rounded-2xl', className)}
        style={{ aspectRatio: '16/9' }}
      >
        <Image
          src={story.coverImage.src.startsWith('[') ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80' : story.coverImage.src}
          alt={story.coverImage.alt}
          fill
          className="object-cover img-zoom"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <span className={cn('category-pill mb-3 self-start', categoryColors[story.category] || 'bg-ocean-100 text-ocean-800')}>
            {categoryLabels[story.category] || story.category}
          </span>
          <h3 className="heading-card text-white mb-2 text-balance">{story.title}</h3>
          <p className="text-sm text-white/70 line-clamp-2 mb-3">{story.excerpt}</p>
          <div className="flex items-center gap-3 text-white/60 text-xs font-sans">
            <Clock size={12} />
            <span>{readingTimeText(story.readingTime)}</span>
            <span>·</span>
            <span>{story.author}</span>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link
        href={`/stories/${story.slug}`}
        className={cn('group flex gap-4 items-start', className)}
      >
        <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
          <Image
            src={story.coverImage.src.startsWith('[') ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' : story.coverImage.src}
            alt={story.coverImage.alt}
            fill
            className="object-cover img-zoom"
            sizes="80px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className={cn('category-pill text-[10px] mb-1.5 self-start', categoryColors[story.category] || 'bg-ocean-100 text-ocean-800')}>
            {categoryLabels[story.category] || story.category}
          </span>
          <h3 className="font-serif font-semibold text-sm text-charcoal leading-snug mb-1 line-clamp-2 group-hover:text-ocean-700 transition-colors">
            {story.title}
          </h3>
          <p className="text-xs text-charcoal-muted/70 font-sans">{readingTimeText(story.readingTime)}</p>
        </div>
      </Link>
    )
  }

  // Default card
  return (
    <Link
      href={`/stories/${story.slug}`}
      className={cn('group card-base card-hover block', className)}
    >
      {/* Cover image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
        <Image
          src={story.coverImage.src.startsWith('[') ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80' : story.coverImage.src}
          alt={story.coverImage.alt}
          fill
          className="object-cover img-zoom"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {story.status === 'placeholder' && (
          <div className="absolute top-3 left-3">
            <span className="placeholder-badge">Draft</span>
          </div>
        )}
      </div>
      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className={cn('category-pill', categoryColors[story.category] || 'bg-ocean-100 text-ocean-800')}>
            {categoryLabels[story.category] || story.category}
          </span>
        </div>
        <h3 className="heading-card text-charcoal mb-2 group-hover:text-ocean-700 transition-colors duration-200 text-balance">
          {story.title}
        </h3>
        <p className="text-sm text-charcoal-muted/80 line-clamp-2 mb-4 font-sans leading-relaxed">
          {story.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-charcoal-muted/60 font-sans">
            <Clock size={12} />
            <span>{readingTimeText(story.readingTime)}</span>
            <span>·</span>
            <span>{formatDate(story.publishedAt)}</span>
          </div>
          <ArrowRight size={16} className="text-ocean-600 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
