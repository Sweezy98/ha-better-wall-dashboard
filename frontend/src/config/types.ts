/**
 * The stored dashboard, as the integration sends it.
 *
 * Mirrors `custom_components/better_wall_dashboard/model.py`, which is the
 * authority: it fills every default and bounds every list before anything is
 * stored, so the frontend can rely on each field being present. A field added
 * here must be added there first, or the backend drops it on the next save.
 */

export type EntityId = string;

export interface Tile {
  id: string;
  /** The component to draw, from the library in `components/library`. */
  type: string;
  entity: EntityId;
  name: string;
  icon: string;
  /** Width and height in cells of the section's grid. */
  w: number;
  h: number;
  /** Component-specific settings; each component documents its own. */
  options: Record<string, unknown>;
}

export interface Section {
  id: string;
  name: string;
  icon: string;
  /** Zero to two readings drawn at the right of the header. */
  status: EntityId[];
  /** A reading's own icon, by its entity; missing from a backend older than this page. */
  status_icons?: Record<EntityId, string>;
  columns: number;
  rows: number;
  /** Square cells sized to fit, so 1x1 tiles match across sections. */
  square: boolean;
  tiles: Tile[];
}

export interface Page {
  id: string;
  /** Column split as percentages, e.g. [75, 25]. */
  columns: number[];
  /** Row split as percentages, e.g. [50, 50]. */
  rows: number[];
  /** Filled row by row into the cells of columns x rows. */
  sections: Section[];
}

export interface NamedEntity {
  id: string;
  entity: EntityId;
  name: string;
  icon: string;
}

/** A condition for showing a quick action (see lib/rules). */
export type Rule =
  | { type: 'state'; entity: EntityId; state: string; not: boolean }
  | { type: 'numeric'; entity: EntityId; above: number | null; below: number | null }
  | { type: 'time'; after: string; before: string }
  | { type: 'sun'; when: 'day' | 'night' }
  | { type: 'home'; who: 'anyone' | 'nobody' };

/** A quick action, shown while all its rules are met; missing from a backend older than this page. */
export interface QuickAction extends NamedEntity {
  rules?: Rule[];
}

export interface BarButton {
  id: string;
  name: string;
  icon: string;
  /** Grid columns of the popup the button opens. */
  columns: number;
  tiles: Tile[];
  /** Its popup of tiles, the intercom's own whose camera `entity` is, or Music Assistant's for its player `entity`; missing from an older backend. */
  opens?: 'tiles' | 'intercom' | 'music_assistant';
  entity?: EntityId;
  /** For an intercom: a ring opens its popup; missing from an older backend. */
  open_on_ring?: boolean;
  /** For an intercom: what its details leave out ("f1", "call_guard", "wifi", "connection"); missing from an older backend. */
  intercom_hide?: string[];
}

export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';

export interface SidebarConfig {
  status: {
    /** The modes shown at the top, left to right, each only while it is on. Wi-Fi is fixed and not one of them. */
    icons?: NamedEntity[];
    wifi_signal: EntityId;
    /** Before `icons`: read by the backend into it, never by the frontend. */
    absence: EntityId;
    guest: EntityId;
    night: EntityId;
  };
  guest_wifi: { qr_image: EntityId; ssid: string; password: string; security: WifiSecurity; hidden: boolean };
  climate: { temperature: EntityId; humidity: EntityId; hours: number };
  persons: EntityId[];
  openings: EntityId[];
  /** Missing from a backend older than this page: then, everything shown. */
  openings_view?: { hide_when_closed: boolean; only_open: boolean };
  travel: {
    entity: EntityId;
    name: string;
    map_url: string;
    maps_api_key: string;
    /** Where work is, for the map: a zone, or an address; missing from an older backend. */
    work_zone?: EntityId;
    work_address?: string;
  };
  quick_actions: QuickAction[];
  calendar: { entities: EntityId[]; days: number };
  weather: { entity: EntityId; temperature: EntityId };
  /** `prefixes` is missing from a backend older than this page, which sends only `prefix`. */
  notifications: { enabled: boolean; prefix: string; prefixes?: string[] };
  /** Missing from a backend older than this page. */
  settings?: { enabled: boolean };
  /** Missing from a backend older than this page. */
  clock?: { style: 'digital' | 'analog'; seconds?: boolean };
  system: NamedEntity[];
  /** Buttons in the settings popup; missing from a backend older than this page. */
  system_buttons?: SystemButton[];
  /** Missing from a backend older than this page: then, no battery row. */
  batteries?: BatteriesConfig;
}

/** A button in the settings popup: a script, a scene, a device's button -- pressed after a second tap when `confirm`. */
export interface SystemButton extends NamedEntity {
  confirm: boolean;
  /** For a switch: what it says while on, and while off; empty for its name. Missing from an older backend. */
  on_name?: string;
  off_name?: string;
}

export interface BatteriesConfig {
  enabled: boolean;
  /** The row only while a battery is critical. */
  hide_when_ok: boolean;
  /** The popup lists only the critical ones. */
  only_critical: boolean;
  /** Percent at or under which a battery is critical. */
  threshold: number;
  /** Batteries left out, e.g. a phone's. */
  hidden: EntityId[];
}

export interface Dashboard {
  id: string;
  name: string;
  /** Four to eight digits guarding Home Assistant's sidebar; empty for none. Only the editor is sent it. */
  pin?: string;
  background: {
    image: string;
    dim: number;
    blur: number;
    /** A plain colour instead of the picture; missing from a backend older than this page. */
    mode?: 'image' | 'color';
    color?: string;
  };
  sidebar: SidebarConfig;
  pages: Page[];
  buttons: BarButton[];
  /** Minutes untouched before a popup closes by itself; 0, never. Missing from an older backend. */
  popup_close_minutes?: number;
  /** Home Assistant's own toasts hidden while the dashboard shows; missing from an older backend. */
  hide_toasts?: boolean;
}

/** What `better_wall_dashboard/subscribe` pushes to a tablet. */
export interface DashboardView {
  dashboard: Dashboard;
  dashboards: { id: string; name: string }[];
  kiosk: boolean;
  is_admin: boolean;
  /** The dashboard has a PIN, which the integration checks. */
  pin_required: boolean;
  /** Home Assistant's sidebar shows this user only the dashboard. */
  sidebar_only?: boolean;
}

/** What `better_wall_dashboard/document` returns to the editor. */
export interface DashboardDocument {
  dashboards: Record<string, Dashboard>;
  users: Record<string, { dashboard: string; kiosk: boolean }>;
}

export interface DashboardUser {
  id: string;
  name: string;
  is_admin: boolean;
  is_active: boolean;
  dashboard: string;
  kiosk: boolean;
  /** Home Assistant's sidebar shows this user only the dashboard. */
  sidebar_only: boolean;
  /** Whether this user's start page is the dashboard; null if unknown. */
  default_panel: boolean | null;
}

export const LIMITS = {
  pages: 10,
  quickActions: 6,
  statusIcons: 6,
  buttons: 5,
  sectionStatus: 2,
  system: 8,
  systemButtons: 12,
  sectionCells: 12,
  tiles: 64,
  calendarDays: 14,
} as const;
