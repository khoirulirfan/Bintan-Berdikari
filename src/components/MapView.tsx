'use client'

import { useEffect, useRef } from 'react'
import type { MapMarker } from '@/types'

interface MapViewProps {
  markers: MapMarker[]
  selected: string[]
}

// Bintan center coordinates
const BINTAN_CENTER: [number, number] = [1.05, 104.55]
const INITIAL_ZOOM = 10

export function MapView({ markers }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersLayerRef = useRef<any[]>([])

  useEffect(() => {
    if (!mapRef.current) return
    if (mapInstanceRef.current) return // already initialized

    async function initMap() {
      const L = (await import('leaflet')).default
      // @ts-ignore
      await import('leaflet/dist/leaflet.css')

      // Fix default icon paths
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      const map = L.map(mapRef.current!, {
        center: BINTAN_CENTER,
        zoom: INITIAL_ZOOM,
        scrollWheelZoom: true,
        zoomControl: true,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map)

      mapInstanceRef.current = map
    }

    initMap()
  }, [])

  // Update markers when prop changes
  useEffect(() => {
    if (!mapInstanceRef.current) return

    async function updateMarkers() {
      const L = (await import('leaflet')).default

      // Remove old markers
      markersLayerRef.current.forEach((m) => m.remove())
      markersLayerRef.current = []

      const CATEGORY_COLORS: Record<string, string> = {
        beaches: '#1a4a7a',
        budaya: '#2a73b5',
        heritage: '#4a9b8e',
        ekowisata: '#2d6a4f',
        kuliner: '#b8863a',
        desa: '#3a9487',
        umkm: '#1a4a7a',
      }

      markers.forEach((marker) => {
        const color = CATEGORY_COLORS[marker.category] || '#1a4a7a'

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              width:32px;height:32px;border-radius:50% 50% 50% 0;
              background:${color};
              border:3px solid white;
              box-shadow:0 2px 8px rgba(0,0,0,0.25);
              transform:rotate(-45deg);
              display:flex;align-items:center;justify-content:center;
            ">
              <span style="transform:rotate(45deg);font-size:12px">📍</span>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        })

        const popup = L.popup({ maxWidth: 280, className: 'bintan-popup' }).setContent(`
          <div style="padding:12px;font-family:Inter,sans-serif;">
            <p style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#4a9b8e;margin:0 0 4px">${marker.category}</p>
            <h3 style="font-family:'Playfair Display',serif;font-size:16px;font-weight:600;color:#1f1f1f;margin:0 0 6px">${marker.name}</h3>
            <p style="font-size:13px;color:#4a4a4a;margin:0 0 10px;line-height:1.5">${marker.shortDescription}</p>
            ${marker.coordinates.isPlaceholder ? '<p style="font-size:11px;color:#b8863a;font-style:italic;margin:0 0 8px">📍 Koordinat perkiraan</p>' : ''}
            ${marker.linkedSlug ? `<a href="/${marker.linkedType === 'destination' ? 'explore' : marker.linkedType}/${marker.linkedSlug}" style="display:inline-flex;align-items:center;gap:6px;background:#1a3a5c;color:white;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:500;text-decoration:none">Baca cerita →</a>` : ''}
          </div>
        `)

        const m = L.marker([marker.coordinates.lat, marker.coordinates.lng], { icon })
          .addTo(mapInstanceRef.current)
          .bindPopup(popup)

        markersLayerRef.current.push(m)
      })
    }

    updateMarkers()
  }, [markers])

  return <div ref={mapRef} className="w-full h-full" style={{ minHeight: '400px' }} />
}
