import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export function SlideArrows({ show, noun }) {
  const { key, 'data-running': running, style } = show.progressProps;
  const two = (value) => String(value).padStart(2, '0');
  return (
    <div className="slide-arrows">
      <span className="slide-count" aria-hidden="true"><b key={show.index}>{two(show.index + 1)}</b> / {two(show.count)}</span>
      <button type="button" aria-label={`${noun} trước`} onClick={show.previous}><ChevronLeft size={18} /></button>
      {show.autoplay && (
        <button type="button" className="slide-toggle" aria-label={show.paused ? 'Tiếp tục tự chuyển' : 'Tạm dừng tự chuyển'} onClick={show.toggle}>
          <svg key={key} className="slide-ring" viewBox="0 0 48 48" data-running={running} style={style} aria-hidden="true"><circle cx="24" cy="24" r="22" /><circle cx="24" cy="24" r="22" pathLength="1" /></svg>
          {show.paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
      <button type="button" aria-label={`${noun} tiếp theo`} onClick={show.next}><ChevronRight size={18} /></button>
    </div>
  );
}

export function SlideProgress({ show, active }) {
  const { key, ...progress } = show.progressProps;
  return (
    <span className="slide-progress" aria-hidden="true">
      {active && (show.autoplay ? <i key={key} {...progress} /> : <i className="is-full" />)}
    </span>
  );
}
