import { memo, useSyncExternalStore } from 'react';
import { Icon as Iconify } from '@iconify/react';
import styled from 'styled-components';
import { iconSetsVersion, onIconSets } from '../../../lib/iconResources';

interface IconProps {
  /** An icon name as Home Assistant writes them: "mdi:sofa", "hue:room-other". */
  icon: string;
  /** Any CSS length; defaults to the surrounding font size. */
  size?: string;
  color?: string;
  className?: string;
}

const StyledIcon = styled.span<{ $size?: string; $color?: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({ $size }) => $size ?? '1em'};
  height: ${({ $size }) => $size ?? '1em'};
  color: ${({ $color }) => $color ?? 'inherit'};
  --mdc-icon-size: ${({ $size }) => $size ?? '1em'};
  /* ha-icon is inline: its line box would sit the glyph on the text
     baseline, low and to the left of the circle it is meant to fill. */
  line-height: 0;
  transition:
    color 0.3s ease-in-out,
    opacity 0.3s ease-in-out;

  ha-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

/**
 * An icon by name, drawn by Home Assistant when we are inside it.
 *
 * `<ha-icon>` resolves Material Design Icons from Home Assistant's own cached
 * icon database and every custom icon set the user has installed, so an icon
 * name that works in Lovelace works here. It exists only inside a Home
 * Assistant page, so it is looked up before it is used; outside -- the dev
 * server -- Iconify draws the MDI ones from its public API instead.
 *
 * A custom set installed as a dashboard resource arrives only after the
 * panel loads it (lib/iconResources): `ha-icon` looks a name up once, so an
 * icon drawn before then is drawn again, as a new element, when it comes.
 */
const Icon: React.FC<IconProps> = ({ icon, size, color, className }) => {
  const native = typeof customElements !== 'undefined' && customElements.get('ha-icon');
  const sets = useSyncExternalStore(onIconSets, iconSetsVersion);
  return (
    <StyledIcon $size={size} $color={color} className={className}>
      {native ? <ha-icon key={icon.includes(':') && !icon.startsWith('mdi:') ? sets : 0} icon={icon} /> : <Iconify icon={icon} />}
    </StyledIcon>
  );
};

export default memo(Icon);
