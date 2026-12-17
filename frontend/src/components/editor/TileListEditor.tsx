import { useState } from 'react';
import type { Tile } from '../../config/types';
import { LIMITS } from '../../config/types';
import { useEntity, useT } from '../../hooks/useHa';
import { LIBRARY_BY_TYPE, type LibraryEntry } from '../library/registry';
import { useOfferedTiles, usePickerEntities } from './useOfferedTiles';
import BetterLightingOptions from './BetterLightingOptions';
import TilePicker from './TilePicker';
import MediaOptions from './MediaOptions';
import IntercomHideFields from './IntercomOptions';
import Icon from '../base/icon/Icon';
import HaButton from './ha/HaButton';
import HaSelector from './ha/HaSelector';
import { useHaControls } from './ha/useHaControls';
import { CheckField, ChipListField, EntityField, IconField, ListControls, NumberField, SelectField, TextField } from './fields';
import { StyledField, StyledRow } from './fields.styled';
import { StyledDetails, StyledEmpty } from './editor.styled';
import { move, newId, replaceAt } from '../../lib/editing';
import { COVER_ACTIVE_WHEN, coverPresets, type CoverActiveWhen } from '../../lib/cover';

/** A tile's component options, edited as JSON: each component defines its own. */
const OptionsField: React.FC<{ value: Record<string, unknown>; onChange: (value: Record<string, unknown>) => void }> = ({
  value,
  onChange,
}) => {
  const [text, setText] = useState(() => (Object.keys(value).length ? JSON.stringify(value) : ''));
  const [invalid, setInvalid] = useState(false);
  const t = useT();
  const ha = useHaControls();
  const accept = (next: string) => {
    setText(next);
    try {
      const parsed = next.trim() ? JSON.parse(next) : {};
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        setInvalid(false);
        onChange(parsed);
        return;
      }
    } catch {
      // fall through
    }
    setInvalid(true);
  };
  if (ha) {
    return (
      <HaSelector
        selector={{ text: {} }}
        value={text}
        label={t('options_json')}
        helper={invalid ? t('json_invalid') : undefined}
        onChange={next => accept(typeof next === 'string' ? next : '')}
      />
    );
  }
  return (
    <StyledField>
      <span className='label'>{t('options_json')}</span>
      <input type='text' value={text} placeholder='{"hours": 24, "color": "#03a9f4"}' onChange={event => accept(event.target.value)} />
      {invalid && <small>{t('json_invalid')}</small>}
    </StyledField>
  );
};

/** A tile's entity, offered from what its type can use (see LibraryEntry). */
const TileEntityField: React.FC<{ value: string; entry: LibraryEntry | undefined; onChange: (entity: string) => void }> = ({
  value,
  entry,
  onChange,
}) => {
  const t = useT();
  const include = usePickerEntities(entry);
  return (
    <EntityField
      label={t('entity')}
      value={value}
      domains={entry?.domains}
      integration={entry?.pickerIntegration}
      include={include}
      onChange={onChange}
    />
  );
};

/** What a folded tile says: what it shows, what kind it is, how big. */
const TileSummary: React.FC<{ tile: Tile }> = ({ tile }) => {
  const t = useT();
  const entity = useEntity(tile.entity || undefined);
  const entry = LIBRARY_BY_TYPE[tile.type];
  const name = tile.name || (entity?.attributes.friendly_name as string | undefined) || tile.entity || (entry ? t(entry.label) : tile.type);
  return (
    <>
      <Icon className='icon' icon={tile.icon || entry?.icon || 'mdi:square-rounded-outline'} />
      <span className='text'>
        <span>{name}</span>
        <span className='secondary'>
          {entry ? t(entry.label) : tile.type} · {tile.w} × {tile.h}
        </span>
      </span>
    </>
  );
};

interface TileListEditorProps {
  tiles: Tile[];
  columns: number;
  rows: number;
  onChange: (tiles: Tile[]) => void;
}

/** The tiles of a section or of a button's popup, chosen from the library: one folded panel each. */
const TileListEditor: React.FC<TileListEditorProps> = ({ tiles, columns, rows, onChange }) => {
  const t = useT();
  const offered = useOfferedTiles();
  const [picking, setPicking] = useState(false);
  const set = (index: number, patch: Partial<Tile>) => onChange(replaceAt(tiles, index, { ...tiles[index], ...patch }));
  return (
    <>
      {tiles.length === 0 && (
        <StyledEmpty>
          <Icon icon='mdi:view-grid-plus-outline' />
          <span>{t('empty_tiles')}</span>
        </StyledEmpty>
      )}
      {tiles.map((tile, index) => {
        const entry = LIBRARY_BY_TYPE[tile.type];
        return (
          <StyledDetails key={tile.id} open={(!tile.entity && entry?.needsEntity !== false) || undefined}>
            <summary>
              <TileSummary tile={tile} />
              <span onClick={event => event.preventDefault()}>
                <ListControls
                  index={index}
                  length={tiles.length}
                  onMove={to => onChange(move(tiles, index, to))}
                  onRemove={() => onChange(tiles.filter((_, i) => i !== index))}
                  onDuplicate={() => onChange([...tiles.slice(0, index + 1), { ...tile, id: newId() }, ...tiles.slice(index + 1)])}
                />
              </span>
            </summary>
            <div className='fold-body'>
              <SelectField
                label={t('type')}
                value={tile.type}
                options={[
                  ...offered.map(item => ({ value: item.type, label: t(item.label) })),
                  // Its own type, even one this house no longer offers or this build does not know.
                  ...(offered.some(item => item.type === tile.type)
                    ? []
                    : [{ value: tile.type, label: entry ? t(entry.label) : tile.type }]),
                ]}
                onChange={type => {
                  const size = LIBRARY_BY_TYPE[type]?.size ?? [1, 1];
                  set(index, { type, w: Math.min(size[0], columns), h: Math.min(size[1], rows) });
                }}
              />
              {entry?.needsEntity !== false && (
                <TileEntityField value={tile.entity} entry={entry} onChange={entity => set(index, { entity })} />
              )}
              <StyledRow>
                <TextField label={t('name')} hint={t('name_hint')} value={tile.name} onChange={name => set(index, { name })} />
                <IconField label={t('icon')} value={tile.icon} onChange={icon => set(index, { icon })} />
              </StyledRow>
              <StyledRow>
                <NumberField
                  label={t('width')}
                  value={tile.w}
                  min={1}
                  max={columns}
                  onChange={w => set(index, { w: Math.max(1, Math.min(columns, w)) })}
                />
                <NumberField
                  label={t('height')}
                  value={tile.h}
                  min={1}
                  max={rows}
                  onChange={h => set(index, { h: Math.max(1, Math.min(rows, h)) })}
                />
              </StyledRow>
              {tile.type === 'sensor' && <OptionsField value={tile.options} onChange={options => set(index, { options })} />}
              {tile.type === 'entity' && tile.entity.startsWith('light.') && (
                <CheckField
                  label={t('light_hide_presets')}
                  hint={t('light_hide_presets_hint')}
                  value={tile.options.hide_presets === true}
                  onChange={hide_presets => set(index, { options: { ...tile.options, hide_presets } })}
                />
              )}
              {(tile.type === 'cover' || tile.type === 'adaptive_cover') && (
                <SelectField
                  label={t('cover_active_when')}
                  hint={t('cover_active_when_hint')}
                  value={
                    COVER_ACTIVE_WHEN.includes(tile.options.active_when as CoverActiveWhen) ? String(tile.options.active_when) : 'open'
                  }
                  options={COVER_ACTIVE_WHEN.map(value => ({ value, label: t(`cover_active_${value}`) }))}
                  onChange={active_when => set(index, { options: { ...tile.options, active_when } })}
                />
              )}
              {(tile.type === 'cover' || tile.type === 'adaptive_cover') && (
                <CheckField
                  label={t('cover_stop_only_moving')}
                  hint={t('cover_stop_only_moving_hint')}
                  value={tile.options.stop_only_moving === true}
                  onChange={stop_only_moving => set(index, { options: { ...tile.options, stop_only_moving } })}
                />
              )}
              {(tile.type === 'cover' || tile.type === 'adaptive_cover') && (
                <ChipListField
                  label={t('cover_presets')}
                  hint={t('cover_presets_hint')}
                  suggestions={['0', '25', '50', '75', '100']}
                  value={coverPresets(tile.options.positions).map(String)}
                  onChange={values => set(index, { options: { ...tile.options, positions: coverPresets(values) } })}
                />
              )}
              {tile.type === 'better_lighting' && <BetterLightingOptions tile={tile} onChange={options => set(index, { options })} />}
              {tile.type === 'media' && <MediaOptions tile={tile} onChange={options => set(index, { options })} />}
              {tile.type === 'music_party' && (
                <CheckField
                  label={t('music_party_hide_when_idle')}
                  hint={t('music_party_hide_when_idle_hint')}
                  value={tile.options.hide_when_idle === true}
                  onChange={hide_when_idle => set(index, { options: { ...tile.options, hide_when_idle } })}
                />
              )}
              {tile.type === 'intercom' && (
                <>
                  <CheckField
                    label={t('intercom_open_on_ring')}
                    hint={t('intercom_open_on_ring_hint')}
                    value={tile.options.open_on_ring !== false}
                    onChange={open_on_ring => set(index, { options: { ...tile.options, open_on_ring } })}
                  />
                  <CheckField
                    label={t('intercom_hide_picture')}
                    hint={t('intercom_hide_picture_hint')}
                    value={tile.options.hide_picture === true}
                    onChange={hide_picture => set(index, { options: { ...tile.options, hide_picture } })}
                  />
                  <IntercomHideFields value={tile.options.hide} onChange={hide => set(index, { options: { ...tile.options, hide } })} />
                </>
              )}
            </div>
          </StyledDetails>
        );
      })}
      <div>
        <HaButton icon='mdi:plus' appearance='filled' disabled={tiles.length >= LIMITS.tiles} onClick={() => setPicking(true)}>
          {t('add_tile')}
        </HaButton>
      </div>
      <TilePicker
        open={picking}
        types={offered}
        onClose={() => setPicking(false)}
        onPick={type => {
          setPicking(false);
          const size = LIBRARY_BY_TYPE[type]?.size ?? [1, 1];
          // A new tile opens by itself: it has no entity yet (see the fold above).
          onChange([
            ...tiles,
            { id: newId(), type, entity: '', name: '', icon: '', w: Math.min(size[0], columns), h: Math.min(size[1], rows), options: {} },
          ]);
        }}
      />
    </>
  );
};

export default TileListEditor;
