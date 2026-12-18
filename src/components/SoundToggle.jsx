import { Volume2, VolumeX } from 'lucide-react';

export default function SoundToggle({ isOn, onToggle }) {
  const Icon = isOn ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={onToggle}
      aria-pressed={isOn}
      aria-label={isOn ? 'Mute music' : 'Play music'}
    >
      <Icon aria-hidden="true" strokeWidth={1.6} />
    </button>
  );
}
