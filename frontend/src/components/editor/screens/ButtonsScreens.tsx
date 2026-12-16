import type { BarButton } from '../../../config/types';
import { LIMITS } from '../../../config/types';
import { useT } from '../../../hooks/useHa';
import { move, newId, replaceAt } from '../../../lib/editing';
import Icon from '../../base/icon/Icon';
import HaButton from '../ha/HaButton';
import TileListEditor from '../TileListEditor';
import IntercomHideFields from '../IntercomOptions';
import { CheckField, EntityField, IconField, ListControls, NumberField, SelectField, TextField } from '../fields';
import { useOfferedTiles } from '../useOfferedTiles';
import { FERMAX_BLUE } from '../../../lib/intercom';
import { MUSIC_ASSISTANT } from '../../../lib/musicAssistant';
import { StyledRow } from '../fields.styled';
import { StyledFieldset, StyledList } from '../editor.styled';
import { ScreenTitle, type ScreenProps } from './common';

/** The bottom bar: up to five buttons, each opening a popup of tiles. */
export const ButtonsScreen: React.FC<ScreenProps> = ({ draft, update, open }) => {
  const t = useT();
  const buttons = draft.buttons;
  const set = (next: BarButton[]) => update({ ...draft, buttons: next });
  return (
    <>
      <ScreenTitle title={t('tab_buttons')} lead={t('lead_buttons')} />
      {buttons.length > 0 && (
        <StyledList>
          {buttons.map((button, index) => (
            <li key={button.id}>
              <button type='button' className='open' onClick={() => open({ kind: 'button', button: index })}>
                <Icon className='icon' icon={button.icon || 'mdi:gesture-tap'} />
                <span className='text'>
                  <span>{button.name || t('button_n', { n: index + 1 })}</span>
                  <span className='secondary'>
                    {button.opens === 'intercom'
                      ? t('button_opens_intercom')
                      : button.opens === 'music_assistant'
                        ? t('button_opens_music')
                        : t('tiles_count', { count: button.tiles.length })}
                  </span>
                </span>
              </button>
              <ListControls
                index={index}
                length={buttons.length}
                onMove={to => set(move(buttons, index, to))}
                onRemove={() => set(buttons.filter((_, i) => i !== index))}
              />
            </li>
          ))}
        </StyledList>
      )}
      <div>
        <HaButton
          icon='mdi:plus'
          appearance='filled'
          disabled={buttons.length >= LIMITS.buttons}
          onClick={() => {
            set([...buttons, { id: newId(), name: '', icon: 'mdi:gesture-tap', columns: 4, tiles: [] }]);
            open({ kind: 'button', button: buttons.length });
          }}
        >
          {t('add_button')} ({buttons.length}/{LIMITS.buttons})
        </HaButton>
      </div>
    </>
  );
};

/** One button: how it looks in the bar, and what it opens -- its popup of tiles, an intercom's, or Music Assistant's. */
export const ButtonScreen: React.FC<ScreenProps & { button: number }> = ({ draft, update, button: index }) => {
  const t = useT();
  const button = draft.buttons[index];
  const set = (patch: Partial<BarButton>) => update({ ...draft, buttons: replaceAt(draft.buttons, index, { ...button, ...patch }) });
  // Offered only where Fermax Blue is installed, as its tile is; kept for a button already set to it.
  const offered = useOfferedTiles();
  const intercomOffered = offered.some(entry => entry.type === 'intercom');
  // The same for Music Assistant.
  const musicOffered = offered.some(entry => entry.type === 'music_assistant');
  const intercom = button.opens === 'intercom';
  const music = button.opens === 'music_assistant';
  const opens = button.opens ?? 'tiles';
  return (
    <>
      <ScreenTitle title={button.name || t('button_n', { n: index + 1 })} lead={t('lead_button')} />
      <StyledFieldset>
        <StyledRow>
          <TextField label={t('name')} value={button.name} onChange={name => set({ name })} />
          <IconField label={t('icon')} value={button.icon} onChange={icon => set({ icon })} />
        </StyledRow>
        {(intercomOffered || intercom || musicOffered || music) && (
          <SelectField
            label={t('button_opens')}
            value={opens}
            options={[
              { value: 'tiles', label: t('button_opens_tiles') },
              ...(intercomOffered || intercom ? [{ value: 'intercom', label: t('button_opens_intercom') }] : []),
              ...(musicOffered || music ? [{ value: 'music_assistant', label: t('button_opens_music') }] : []),
            ]}
            onChange={next =>
              next === 'intercom' || next === 'music_assistant'
                ? // The entity of such a tile already in its popup, if there is one.
                  set({
                    opens: next,
                    entity:
                      (button.opens === next ? button.entity : '') ||
                      button.tiles.find(tile => tile.type === (next === 'intercom' ? 'intercom' : 'music_assistant'))?.entity ||
                      '',
                  })
                : set({ opens: 'tiles' })
            }
          />
        )}
        {music ? (
          <EntityField
            label={t('button_music')}
            hint={t('button_music_hint')}
            value={button.entity ?? ''}
            domains={['media_player']}
            integration={MUSIC_ASSISTANT}
            onChange={entity => set({ entity })}
          />
        ) : intercom ? (
          <>
            <EntityField
              label={t('button_intercom')}
              hint={t('button_intercom_hint')}
              value={button.entity ?? ''}
              domains={['camera']}
              integration={FERMAX_BLUE}
              onChange={entity => set({ entity })}
            />
            <CheckField
              label={t('intercom_open_on_ring')}
              hint={t('intercom_open_on_ring_hint')}
              value={button.open_on_ring !== false}
              onChange={open_on_ring => set({ open_on_ring })}
            />
            <IntercomHideFields value={button.intercom_hide} onChange={intercom_hide => set({ intercom_hide })} />
          </>
        ) : (
          <NumberField
            label={t('columns')}
            hint={t('button_columns_hint')}
            value={button.columns}
            min={1}
            max={LIMITS.sectionCells}
            onChange={columns => set({ columns })}
          />
        )}
      </StyledFieldset>
      {!intercom && !music && (
        <StyledFieldset>
          <h3>{t('tiles')}</h3>
          <TileListEditor tiles={button.tiles} columns={button.columns} rows={LIMITS.sectionCells} onChange={tiles => set({ tiles })} />
        </StyledFieldset>
      )}
    </>
  );
};
