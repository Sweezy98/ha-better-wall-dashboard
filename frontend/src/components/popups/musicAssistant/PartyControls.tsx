import { memo } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import Bubble from '../../base/bubble/Bubble';
import WifiQr from '../WifiQr';
import { useCallService, useEntity, useT } from '../../../hooks/useHa';
import type { PartyError } from '../../../hooks/useMusicAssistant';
import { showsParty, type PartyState } from '../../../lib/musicAssistant';
import type { TranslationKey } from '../../../lib/i18n';

const StyledParty = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(0.6)};

  /* The join code, as large as the column, on its own card. */
  .code {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.6)};
    padding: ${u(1)};
    border-radius: ${u(1)};
    background: ${({ theme }) => theme.bubble.background};
    box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.colors.warm} 45%, transparent);
  }

  .code .qr {
    width: 100%;
    max-width: ${u(15)};
    aspect-ratio: 1;
  }

  .code .scan {
    font-size: ${u(1)};
    font-weight: 600;
    text-align: center;
  }

  .code .hint {
    font-size: ${u(0.8)};
    color: ${({ theme }) => theme.text.secondary};
    text-align: center;
  }
`;

/** Why party mode could not be switched, in words a guest at the tablet can pass on. */
const ERRORS: Record<PartyError['code'], TranslationKey> = {
  needs_token: 'music_party_needs_token',
  no_party: 'music_party_no_plugin',
  failed: 'music_party_failed',
};

/** A dashboard display: lit while it shows the Party dashboard, which a tap shows or takes away. */
const DisplayBubble: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const theme = useTheme();
  const callService = useCallService();
  const display = useEntity(id);
  if (!display) return null;
  const shown = showsParty(display);
  const name = (display.attributes.friendly_name as string | undefined) ?? id;
  return (
    <Bubble
      name={t('music_party_on_display', { name })}
      state={shown ? t('music_party_shown') : t('music_party_show')}
      icon='mdi:television-play'
      iconColor={shown ? theme.colors.warm : undefined}
      active={shown}
      lit={shown}
      onClick={() =>
        void (shown
          ? callService('media_player', 'turn_off', undefined, { entity_id: id })
          : callService('media_player', 'play_media', { media_content_type: 'dashboard', media_content_id: 'party' }, { entity_id: id }))
      }
    />
  );
};

interface PartyControlsProps {
  party: PartyState;
  busy: boolean;
  error: PartyError | null;
  setEnabled: (enabled: boolean) => void;
  setKaraoke: (karaoke: boolean) => void;
  displays: string[];
  /** The join code above the buttons, while guests can join. */
  code?: boolean;
}

/**
 * Party mode's controls, wherever they are: the join code while guests can
 * join, party mode itself, and -- only while it is on -- karaoke and Music
 * Assistant's Party dashboard on each of its displays (the TV), without
 * touching what plays.
 */
const PartyControls: React.FC<PartyControlsProps> = ({ party, busy, error, setEnabled, setKaraoke, displays, code = true }) => {
  const t = useT();
  const theme = useTheme();
  return (
    <StyledParty>
      {code && party.enabled && party.url && (
        <div className='code'>
          <span className='qr'>
            <WifiQr payload={party.url} icon='mdi:party-popper' />
          </span>
          <span className='scan'>{t('music_party_scan')}</span>
          <span className='hint'>{t('music_party_scan_hint')}</span>
        </div>
      )}
      <Bubble
        name={t('music_party_mode')}
        state={busy ? t('music_party_switching') : error ? t(ERRORS[error.code]) : party.enabled ? t('music_party_on') : t('off')}
        icon='mdi:party-popper'
        iconColor={party.enabled ? theme.colors.warm : undefined}
        active={party.enabled}
        lit={party.enabled}
        onClick={busy ? undefined : () => setEnabled(!party.enabled)}
      />
      {/* Karaoke and the TV belong to a party: offered only while one runs. */}
      {party.enabled && party.karaoke !== null && (
        <Bubble
          name={t('music_party_karaoke')}
          state={party.karaoke ? t('on') : t('off')}
          icon='mdi:microphone-variant'
          iconColor={party.karaoke ? theme.colors.warm : undefined}
          active={party.karaoke}
          lit={party.karaoke}
          onClick={busy ? undefined : () => setKaraoke(!party.karaoke)}
        />
      )}
      {party.enabled && displays.map(id => <DisplayBubble key={id} id={id} />)}
    </StyledParty>
  );
};

export default memo(PartyControls);
