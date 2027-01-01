// SPDX-License-Identifier: MIT
type PlayerDiscProps = {
  color: string;
  /** Direction the player's body faces, in degrees; 0 is to the right. */
  angle: number;
  className?: string;
};

/** A player as the simulator's monitor draws it. Decorative, so hidden from screen readers. */
export default function PlayerDisc({color, angle, className}: PlayerDiscProps): JSX.Element {
  return (
    <svg className={className} viewBox="-120 -120 240 240" aria-hidden="true">
      <circle r="120" fill={color} />
      <g transform={`rotate(${angle})`}>
        <path d="M0 -108 A108 108 0 0 0 0 108 Z" fill="#000" />
        <path d="M0 0 H120" stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
      </g>
      <circle r="36" fill="none" stroke="#3fb8b0" strokeOpacity="0.5" strokeWidth="1.5" />
    </svg>
  );
}
