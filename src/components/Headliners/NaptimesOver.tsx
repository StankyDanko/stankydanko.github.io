import { tracks } from '../../data/tracks'

interface Props {
  onPressPlay: () => void
}

export function NaptimesOverContent({ onPressPlay }: Props) {
  const previewTracks = tracks.slice(0, 3)

  return (
    <div className="min-w-0">
      <p className="sd-label mb-1" style={{ color: 'var(--sd-lamp)' }}>
        Tracklist preview
      </p>
      <ol className="text-sm leading-loose text-[var(--sd-dim)]">
        {previewTracks.map((track) => (
          <li key={track.id} className="truncate">
            {String(track.id).padStart(2, '0')}. {track.title}{' '}
            <span className="text-[var(--sd-leaf)]/75">{track.subgenre.toLowerCase()}</span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onPressPlay}
        className="sd-btn mt-2 text-[var(--sd-night)]"
        style={{ backgroundColor: 'var(--sd-lamp)', boxShadow: '0 3px 0 var(--sd-plum)' }}
      >
        ▶ Press play, all {tracks.length} tracks
      </button>
    </div>
  )
}
