'use client'

import { useEffect, useRef, useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Quote } from 'lucide-react'
import { stories } from '@/data/stories'
import { destinations } from '@/data/destinations'
import { StoryCard } from '@/components/StoryCard'
import { DestinationCard } from '@/components/DestinationCard'
import { categoryLabels, categoryColors, formatDate, readingTimeText } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { ContentBlock } from '@/types'

function safeImgSrc(src: string) {
  return src.startsWith('[') ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80' : src
}

function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={i} className={cn('font-sans text-[1.05rem] leading-[1.85] text-charcoal-muted',
                block.text?.startsWith('[') && 'italic text-charcoal-muted/50')}>
                {block.text}
              </p>
            )
          case 'pullquote':
            return (
              <blockquote key={i} className="pull-quote">
                <Quote size={20} className="text-ocean-300 mb-2" />
                {block.text}
              </blockquote>
            )
          case 'heading':
            return block.level === 2
              ? <h2 key={i} className="font-serif font-semibold text-2xl text-charcoal mt-10 mb-3">{block.text}</h2>
              : <h3 key={i} className="font-serif font-semibold text-xl text-charcoal mt-8 mb-2">{block.text}</h3>
          case 'list':
            return (
              <ul key={i} className="space-y-2">
                {block.items?.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 font-sans text-base text-charcoal-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-ocean-400 flex-shrink-0 mt-2.5" />
                    {item}
                  </li>
                ))}
              </ul>
            )
          case 'image':
            return block.image ? (
              <figure key={i} className="my-8">
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
                  <Image
                    src={safeImgSrc(block.image.src)}
                    alt={block.image.alt}
                    fill className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                </div>
                {block.image.caption && (
                  <figcaption className="text-center text-xs text-charcoal-muted/50 font-sans mt-3 italic">
                    {block.image.caption}
                  </figcaption>
                )}
              </figure>
            ) : null
          default:
            return null
        }
      })}
    </div>
  )
}

export default function StoryDetailPage({ params }: { params: { slug: string } }) {
  const story = stories.find((s) => s.slug === params.slug)
  if (!story) notFound()

  const articleRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = articleRef.current
    if (!el) return
    const update = () => {
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const scrolled = -rect.top
      setProgress(Math.min(100, Math.max(0, (scrolled / total) * 100)))
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const relatedStories = stories.filter(
    (s) => story.relatedStories?.includes(s.slug) && s.id !== story.id
  )
  const relatedPlaces = destinations.filter(
    (d) => story.relatedPlaces?.includes(d.slug)
  )

  return (
    <>
      {/* Reading progress bar */}
      <div
        className="progress-bar"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progres membaca"
      />

      {/* Hero */}
      <section className="relative" style={{ height: '65vh', minHeight: '450px' }}>
        <Image
          src={safeImgSrc(story.coverImage.src)}
          alt={story.coverImage.alt}
          fill className="object-cover"
          priority sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/10" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container-narrow">
            <Link href="/stories" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white font-sans text-sm transition-colors mb-5">
              <ArrowLeft size={14} /> Semua Cerita
            </Link>
            <span className={cn('category-pill mb-4 block w-fit', categoryColors[story.category] || 'bg-ocean-100 text-ocean-800')}>
              {categoryLabels[story.category] || story.category}
            </span>
            <h1 className="font-serif font-bold text-white mb-4 text-balance"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
              {story.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/60 font-sans text-sm">
              <span className="flex items-center gap-1.5"><Clock size={13} />{readingTimeText(story.readingTime)}</span>
              <span className="flex items-center gap-1.5"><Calendar size={13} />{formatDate(story.publishedAt)}</span>
              <span>Oleh {story.author}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article */}
      <article ref={articleRef} className="py-12 md:py-16">
        <div className="container-narrow">
          {/* Opening quote */}
          {story.openingQuote && (
            <blockquote className="font-serif text-xl md:text-2xl italic text-ocean-800 text-center mb-12 leading-relaxed">
              "{story.openingQuote}"
            </blockquote>
          )}

          {/* Status notice */}
          {story.status === 'placeholder' && (
            <div className="mb-8 p-4 rounded-xl bg-sand-50 border border-sand-200">
              <p className="font-sans text-sm text-sand-700 italic">
                ℹ️ Cerita ini sedang dalam proses dokumentasi. Konten akan diperbarui setelah pengumpulan data lapangan selesai.
              </p>
            </div>
          )}

          {/* Content */}
          <ContentRenderer blocks={story.content} />

          {/* Tags */}
          {story.tags && story.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-stone-100">
              {story.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-stone-100 text-charcoal-muted text-xs font-sans">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Related places */}
      {relatedPlaces.length > 0 && (
        <section className="section bg-white">
          <div className="container-editorial">
            <h2 className="font-serif font-semibold text-charcoal text-2xl mb-8">Tempat yang diceritakan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPlaces.map((d) => <DestinationCard key={d.id} destination={d} />)}
            </div>
          </div>
        </section>
      )}

      {/* Related stories */}
      {relatedStories.length > 0 && (
        <section className="section bg-cream">
          <div className="container-editorial">
            <h2 className="font-serif font-semibold text-charcoal text-2xl mb-8">Cerita terkait</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedStories.map((s) => <StoryCard key={s.id} story={s} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
