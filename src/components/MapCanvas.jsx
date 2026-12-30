import L from 'leaflet'
import { MapContainer, Marker, Polygon, Popup, TileLayer, useMap } from 'react-leaflet'
import { LocateFixed, MapPin, Minus, Plus } from 'lucide-react'
import { MAP_CENTER, MAP_DEFAULT_ZOOM, mapLocations, mapZones } from '../data/mockData'

const markerIcons = new Map()

function getMarkerIcon(color) {
  if (!markerIcons.has(color)) {
    markerIcons.set(
      color,
      L.divIcon({
        className: 'garden-marker',
        html: `<span class="garden-marker-wrap" style="--marker-color:${color}"><span class="garden-marker__dot"></span></span>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        popupAnchor: [0, -12],
      }),
    )
  }
  return markerIcons.get(color)
}

function MapControls() {
  const map = useMap()

  return (
    <div className="map-toolbar" role="group" aria-label="地图控制">
      <button type="button" onClick={() => map.zoomIn()} aria-label="放大地图">
        <Plus size={15} />
      </button>
      <button type="button" onClick={() => map.zoomOut()} aria-label="缩小地图">
        <Minus size={15} />
      </button>
      <span className="mx-0.5 h-4 w-px bg-white/10" />
      <button
        type="button"
        onClick={() => map.flyTo(MAP_CENTER, MAP_DEFAULT_ZOOM, { duration: 0.9 })}
        aria-label="回到中心"
      >
        <LocateFixed size={15} />
      </button>
    </div>
  )
}

export default function MapCanvas({ view, viewLabel }) {
  const locations = mapLocations[view] ?? []
  const zones = mapZones[view] ?? []

  return (
    <div className="scene-wrap map-scene">
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_DEFAULT_ZOOM}
        zoomControl={false}
        minZoom={11}
        maxZoom={18}
        scrollWheelZoom
        className="leaflet-map"
      >
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
          attribution="Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ"
        />
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
        />

        {zones.map((zone) => (
          <Polygon
            key={zone.id}
            positions={zone.positions}
            pathOptions={{
              color: zone.color,
              weight: 1.5,
              dashArray: '5 6',
              fillColor: zone.color,
              fillOpacity: 0.1,
            }}
          >
            <Popup>
              <div className="min-w-[120px]">
                <p className="text-[12px] font-semibold text-slate-100">{zone.name}</p>
                <p className="mt-1 text-[11px] text-slate-400">重点监测区域</p>
              </div>
            </Popup>
          </Polygon>
        ))}

        {locations.map((location) => (
          <Marker
            key={location.id}
            position={location.position}
            icon={getMarkerIcon(location.color)}
          >
            <Popup>
              <div className="min-w-[168px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-semibold text-slate-100">
                    {location.name}
                  </span>
                  <span
                    className="rounded-md px-1.5 py-0.5 text-[10px]"
                    style={{
                      color: location.color,
                      backgroundColor: `${location.color}1a`,
                    }}
                  >
                    {location.status}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-slate-400">
                  <span>{location.category}</span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <MapPin size={10} />
                    {location.position[0].toFixed(3)}, {location.position[1].toFixed(3)}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        <MapControls />
      </MapContainer>

      <div className="hud-frame map-hud-frame">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <div className="hud-left">
          <span className="pulse" /> 园林绿化一张图 · {viewLabel}视角
        </div>
        <div className="hud-right">LEAFLET · GIS</div>
      </div>
    </div>
  )
}
