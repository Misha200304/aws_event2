import {useState} from 'react';
import {Plus} from 'lucide-react';
import type {MediaFocalPoint, MediaRecord} from '../content/siteContent';

const ASPECT_RATIO_CLASSES: Record<MediaRecord['ratio'], string> = {
  '3:1': 'aspect-[3/1]',
  '16:9': 'aspect-[16/9]',
  '4:5': 'aspect-[4/5]',
  '2:1': 'aspect-[2/1]',
  '4:3': 'aspect-[4/3]',
  '3:2': 'aspect-[3/2]',
};

const FOCAL_POINT_CLASSES: Record<MediaFocalPoint, string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
  'top-left': 'object-left-top',
  'top-right': 'object-right-top',
  'bottom-left': 'object-left-bottom',
  'bottom-right': 'object-right-bottom',
};

interface MediaFrameProps {
  media: MediaRecord;
  isDraft: boolean;
  roundedVariant?: 'small' | 'media';
  eager?: boolean;
  className?: string;
}

export function MediaFrame({
  media,
  isDraft,
  roundedVariant = 'media',
  eager = false,
  className = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  const hasValidSrc = media.src.trim().length > 0 && !hasError;
  const aspectClass = ASPECT_RATIO_CLASSES[media.ratio];
  const radiusClass =
    roundedVariant === 'small' ? 'rounded-[8px]' : 'rounded-[14px] md:rounded-[24px]';

  // Production mode: collapse missing or failed optional media cleanly.
  if (!hasValidSrc && !isDraft) {
    return null;
  }

  if (!hasValidSrc) {
    return (
      <div
        role="img"
        aria-label={`${media.id} ${media.label} placeholder frame, ${media.ratio} aspect ratio`}
        className={`relative w-full ${aspectClass} ${radiusClass} bg-[#252525] border border-dashed border-[#424242] flex items-center justify-center overflow-hidden ${className}`}
      >
        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center select-none">
          <Plus
            className={
              roundedVariant === 'small'
                ? 'w-4 h-4 text-[#C9C9C9]'
                : 'w-5 h-5 text-[#C9C9C9]'
            }
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="type-label text-[#C9C9C9] leading-snug">
            {media.id} / {media.label} / {media.ratio}
          </span>
        </div>
      </div>
    );
  }

  const fitClass = media.fit === 'contain' ? 'object-contain' : 'object-cover';
  const focalClass = FOCAL_POINT_CLASSES[media.focalPoint] ?? 'object-center';

  return (
    <div
      className={`group relative w-full ${aspectClass} ${radiusClass} bg-[#202020] overflow-hidden ${className}`}
    >
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={`w-full h-full ${fitClass} ${focalClass} transition-transform duration-[280ms] ease-out motion-reduce:transition-none motion-reduce:transform-none group-hover:scale-[1.025]`}
      />
    </div>
  );
}
