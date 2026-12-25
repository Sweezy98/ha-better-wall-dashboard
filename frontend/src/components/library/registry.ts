import type { Tile } from '../../config/types';
import type { TranslationKey } from '../../lib/i18n';
import { TAP_DOMAINS } from '../../hooks/useHa';
import { coversSteered, hasNumericHistory } from '../../lib/entityFilters';
import EntityTile from './tiles/EntityTile';
import SensorTile from './tiles/SensorTile';
import BetterLightingTile from './tiles/BetterLightingTile';
import CoverTile from './tiles/CoverTile';
import AdaptiveCoverTile from './tiles/AdaptiveCoverTile';
import MediaTile from './tiles/MediaTile';
import IntercomTile from './tiles/IntercomTile';
import { DishwasherTile, DryerTile, WasherTile } from './tiles/ApplianceTile';
import MusicAssistantTile from './tiles/MusicAssistantTile';
import PartyTile from './tiles/PartyTile';
import { HOMECONNECT_WS, type ApplianceKind } from '../../lib/appliance';
import { WASHDATA, isPlugState, plugKind } from '../../lib/plug';
import { MUSIC_ASSISTANT } from '../../lib/musicAssistant';

export interface TileProps {
  tile: Tile;
}

interface PickerEntity {
  state: string;
  attributes: Record<string, unknown>;
}

/** What the entity registry says of an entity, as far as a picker needs it. */
interface PickerRegistry {
  platform?: string;
  translation_key?: string;
}

export interface LibraryEntry {
  type: string;
  label: TranslationKey;
  /** What it is for, a line in the editor's picker. */
  description: TranslationKey;
  icon: string;
  component: React.FC<TileProps>;
  /** Whether the tile is pointless without an entity. */
  needsEntity: boolean;
  /** Domains offered in the editor's entity picker; empty offers all. */
  domains: string[];
  /** Cells it takes when first added. */
  size: [number, number];
  /** Offered only where this integration is installed, or one of these. */
  integration?: string | string[];
  /** The entity picker offers only this integration's entities. */
  pickerIntegration?: string;
  /** Narrower still: the entities, of those, it can do anything with. */
  pickerEntities?: (
    entities: Record<string, PickerEntity>,
    platformOf: (entityId: string) => string | undefined,
    registryOf: (entityId: string) => PickerRegistry | undefined
  ) => string[];
}

/**
 * Every component a tile can be.
 *
 * This is the library the editor offers. A component added here appears in
 * the editor's type menu and can be placed on any page or in any button's
 * popup; the stored `type` is its key, so a key is forever once released --
 * rename the label, never the key. The device controls to come are added
 * the same way.
 */
export const LIBRARY: LibraryEntry[] = [
  {
    type: 'entity',
    label: 'tile_entity',
    description: 'tile_entity_hint',
    icon: 'mdi:gesture-tap-button',
    component: EntityTile,
    needsEntity: true,
    // What one tap can switch, toggle, run or press.
    domains: TAP_DOMAINS,
    size: [1, 1],
  },
  {
    type: 'sensor',
    label: 'tile_sensor',
    description: 'tile_sensor_hint',
    icon: 'mdi:chart-bell-curve-cumulative',
    component: SensorTile,
    needsEntity: true,
    domains: ['sensor', 'input_number', 'number', 'counter'],
    // A graph needs numbers: not a sensor whose state is a word.
    pickerEntities: entities => Object.keys(entities).filter(id => hasNumericHistory(id, entities[id])),
    size: [2, 1],
  },
  {
    type: 'cover',
    label: 'tile_cover',
    description: 'tile_cover_hint',
    icon: 'mdi:window-shutter',
    component: CoverTile,
    needsEntity: true,
    domains: ['cover'],
    size: [2, 1],
  },
  {
    type: 'better_lighting',
    label: 'tile_better_lighting',
    description: 'tile_better_lighting_hint',
    icon: 'mdi:lightbulb-group',
    component: BetterLightingTile,
    needsEntity: true,
    domains: ['light'],
    size: [2, 2],
    integration: 'better_lighting',
    pickerIntegration: 'better_lighting',
  },
  {
    // Given the cover it steers, which people know, not the instance.
    type: 'adaptive_cover',
    label: 'tile_adaptive_cover',
    description: 'tile_adaptive_cover_hint',
    icon: 'mdi:window-shutter-auto',
    component: AdaptiveCoverTile,
    needsEntity: true,
    domains: ['cover'],
    size: [2, 2],
    integration: 'adaptive_cover_pro',
    // Only the covers an instance steers.
    pickerEntities: coversSteered,
  },
  {
    // Given the main player -- the receiver, where there is one -- and, in
    // its options, the players that play through it.
    type: 'media',
    label: 'tile_media',
    description: 'tile_media_hint',
    icon: 'mdi:multimedia',
    component: MediaTile,
    needsEntity: true,
    domains: ['media_player'],
    size: [2, 2],
  },
  {
    // Given the intercom's camera: its doors and switches are found on its device.
    type: 'intercom',
    label: 'tile_intercom',
    description: 'tile_intercom_hint',
    icon: 'mdi:doorbell-video',
    component: IntercomTile,
    needsEntity: true,
    domains: ['camera'],
    size: [2, 2],
    integration: 'fermax_blue',
    pickerIntegration: 'fermax_blue',
  },
];

/**
 * The appliance's operation state, which every Home Connect appliance has
 * and which says what it does: given that, the tile finds the rest on its
 * device. Told apart from the other enum sensors by the states it can be in.
 */
const operationStates = (entities: Record<string, PickerEntity>, platformOf: (entityId: string) => string | undefined) =>
  Object.keys(entities).filter(id => {
    const options = entities[id].attributes.options;
    return (
      id.startsWith('sensor.') &&
      platformOf(id) === HOMECONNECT_WS &&
      Array.isArray(options) &&
      options.includes('run') &&
      options.includes('finished')
    );
  });

/**
 * An appliance behind a smart plug: WashData's state sensor for it, told by
 * its platform and translation key, of the kind the tile draws -- WashData
 * says which by the icon it gives the sensor.
 */
const plugStates =
  (kind: ApplianceKind) => (entities: Record<string, PickerEntity>, registryOf: (entityId: string) => PickerRegistry | undefined) =>
    Object.keys(entities).filter(id => {
      const entry = registryOf(id);
      return isPlugState(entry && { entity_id: id, ...entry }) && plugKind(entities[id].attributes.icon) === kind;
    });

const appliance = (type: ApplianceKind, icon: string, component: React.FC<TileProps>): LibraryEntry => ({
  // Given the appliance's operation state: the rest is found on its device.
  // Or, for one behind a smart plug, WashData's state sensor: the rest is on its device too.
  type,
  label: `tile_${type}`,
  description: `tile_${type}_hint`,
  icon,
  component,
  needsEntity: true,
  domains: ['sensor'],
  size: [1, 1],
  integration: [HOMECONNECT_WS, WASHDATA],
  pickerEntities: (entities, platformOf, registryOf) => [
    ...operationStates(entities, platformOf),
    ...plugStates(type)(entities, registryOf),
  ],
});

LIBRARY.push(
  appliance('dishwasher', 'mdi:dishwasher', DishwasherTile),
  appliance('washer', 'mdi:washing-machine', WasherTile),
  appliance('dryer', 'mdi:tumble-dryer', DryerTile),
  {
    // Given the player to start with; any of Music Assistant's can be chosen in its details.
    type: 'music_assistant',
    label: 'tile_music_assistant',
    description: 'tile_music_assistant_hint',
    icon: 'mdi:music-box-multiple',
    component: MusicAssistantTile,
    needsEntity: true,
    domains: ['media_player'],
    size: [2, 2],
    integration: MUSIC_ASSISTANT,
    pickerIntegration: MUSIC_ASSISTANT,
  },
  {
    // Given any of Music Assistant's players: it says which Music Assistant.
    type: 'music_party',
    label: 'tile_music_party',
    description: 'tile_music_party_hint',
    icon: 'mdi:party-popper',
    component: PartyTile,
    needsEntity: true,
    domains: ['media_player'],
    size: [1, 1],
    integration: MUSIC_ASSISTANT,
    pickerIntegration: MUSIC_ASSISTANT,
  }
);

export const LIBRARY_BY_TYPE: Record<string, LibraryEntry> = Object.fromEntries(LIBRARY.map(entry => [entry.type, entry]));
