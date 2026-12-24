import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export function SlideArrows({ show, noun }) {
  return (
    <div className="slide-arrows">
      <button type="button" aria-label={`${noun} trước`} onClick={show.previous}><ChevronLeft size={18} /></button>
      {show.autoplay && (
        <button type="button" aria-label={show.paused ? 'Tiếp tục tự chuyển' : 'Tạm dừng tự chuyển'} onClick={show.toggle}>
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
