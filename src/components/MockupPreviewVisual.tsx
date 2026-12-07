import React, { useState } from 'react';
import {
  PENTASTUDIO_LOGO_URL,
  PENTASTUDIO_LOGO_WHITE_URL,
  type MockupItem,
} from '../data/mockups';
import { StudioVectorMockup } from './StudioVectorMockup';

interface MockupPreviewVisualProps {
  item: MockupItem;
  imgClassName?: string;
}

export const MockupPreviewVisual: React.FC<MockupPreviewVisualProps> = ({
  item,
  imgClassName = 'h-full w-full object-cover',
}) => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(item.imageUrl) && !imgError;

  if (!showPhoto) {
    return (
      <StudioVectorMockup
        variant={item.vectorVariant}
        category={item.category}
        title={item.title}
      />
    );
  }

  const placement = item.logoPlacement;
  const logoSrc =
    placement?.variant === 'white' ? PENTASTUDIO_LOGO_WHITE_URL : PENTASTUDIO_LOGO_URL;

  return (
    <div className="relative h-full w-full select-none">
      <img
        src={item.imageUrl}
        alt={`${item.title} dengan logo Penta Studio`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={imgClassName}
      />

      {placement && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: `${placement.leftPct}%`,
            top: `${placement.topPct}%`,
            width: `${placement.widthPct}%`,
            transform: `translate(-50%, -50%) rotate(${placement.rotateDeg}deg) skewY(${placement.skewYDeg ?? 0}deg)`,
            mixBlendMode: placement.variant === 'white' ? 'normal' : 'multiply',
            opacity: placement.opacity ?? 0.9,
          }}
        >
          <img
            src={logoSrc}
            alt="Logo Penta Studio"
            className={`h-auto w-full object-contain ${
              placement.variant === 'deboss'
                ? 'drop-shadow-[1px_1px_0px_rgba(255,255,255,0.65)]'
                : placement.variant === 'white'
                  ? 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]'
                  : ''
            }`}
          />
        </div>
      )}
    </div>
  );
};
