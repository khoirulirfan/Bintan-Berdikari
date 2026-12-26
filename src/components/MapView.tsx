'use client'

import { useEffect, useRef, useState } from 'react'
import type { MapMarker } from '@/types'

interface MapViewProps {
  markers: MapMarker[]
  selected: string[]
}

// Bintan center coordinates
const BINTAN_CENTER: [number, number] = [1.05, 104.55]
const INITIAL_ZOOM = 10

const CATEGORY_COLORS: Record<string, string> = {
  beaches: '#155567',
  budaya: '#1E7F98',
  heritage: '#19687D',
  ekowisata: '#258BA4',
  kuliner: '#C29C14',
  desa: '#0F3D4C',
  umkm: '#419FB5',
}

export function MapView({ markers }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersLayerRef = useRef<any[]>([])
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function initMap() {
      if (!mapRef.current || cancelled) return

      const L = (await import('leaflet')).default
      // @ts-ignore
      await import('leaflet/dist/leaflet.css')

      if (cancelled || !mapRef.current) return

      // Guard against React Strict Mode double initialization
      const container = mapRef.current as any
      if (container._leaflet_id || mapInstanceRef.current) return

      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      const map = L.map(container, {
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
      setMapReady(true)
    }

    initMap()

    return () => {
      cancelled = true
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      markersLayerRef.current = []
      setMapReady(false)
    }
  }, [])

  // Update markers when map is ready or filter changes
  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current) return

    let cancelled = false

    async function updateMarkers() {
      const L = (await import('leaflet')).default
      if (cancelled || !mapInstanceRef.current) return

      markersLayerRef.current.forEach((m) => m.remove())
      markersLayerRef.current = []

      markers.forEach((marker) => {
        const color = CATEGORY_COLORS[marker.category] || '#155567'

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              width:26px;height:26px;border-radius:50% 50% 50% 0;
              background:${color};
              border:2.5px solid white;
              box-shadow:0 2px 8px rgba(0,0,0,0.28);
              transform:rotate(-45deg);
              display:flex;align-items:center;justify-content:center;
            ">
              <span style="width:7px;height:7px;border-radius:50%;background:white;display:block"></span>
            </div>
          `,
          iconSize: [26, 26],
          iconAnchor: [13, 26],
        })

        const popup = L.popup({ maxWidth: 280, className: 'bintan-popup' }).setContent(`
          <div style="padding:12px;font-family:Inter,sans-serif;">
            <p style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#1E7F98;margin:0 0 4px">${marker.category}</p>
            <h3 style="font-family:'Playfair Display',serif;font-size:16px;font-weight:600;color:#1f1f1f;margin:0 0 6px">${marker.name}</h3>
            <p style="font-size:13px;color:#4a4a4a;margin:0 0 10px;line-height:1.5">${marker.shortDescription}</p>
            ${marker.coordinates.isPlaceholder ? '<p style="font-size:11px;color:#7C620C;font-style:italic;margin:0 0 8px">Koordinat perkiraan</p>' : ''}
            ${marker.linkedSlug ? `<a href="/${marker.linkedType === 'destination' ? 'explore' : marker.linkedType}/${marker.linkedSlug}" style="display:inline-flex;align-items:center;gap:6px;background:#0F3D4C;color:white;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:500;text-decoration:none">Baca cerita</a>` : ''}
          </div>
        `)

        const m = L.marker([marker.coordinates.lat, marker.coordinates.lng], { icon })
          .addTo(mapInstanceRef.current)
          .bindPopup(popup)

        markersLayerRef.current.push(m)
      })
    }

    updateMarkers()

    return () => {
      cancelled = true
    }
  }, [markers, mapReady])

  return <div ref={mapRef} className="w-full h-full" style={{ minHeight: '400px' }} />
}
