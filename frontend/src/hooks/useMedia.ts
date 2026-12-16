import { useMemo } from 'react';
import { useHass } from '@hakit/core';
import { useEntity, useHassUrl, useLanguage } from './useHa';
import {
  activePlayer,
  audioSensors,
  denonDb,
  formatColorSpace,
  formatHdr,
  formatPixelDepth,
  formatVideoSignal,
  hdrKind,
  playerOn,
  volumeInDb,
  type AudioSensor,
  type HdrKind,
  type VolumeUnit,
} from '../lib/media';
import { formatNumber } from '../lib/format';

/** Of several players, the one to show (see activePlayer); the tile re-renders when that changes, not with every state. */
export function useActivePlayer(ids: string[]): string | undefined {
  return useHass(state => activePlayer(ids, state.entities));
}

/**
 * A player's picture as a URL to load: Home Assistant's proxy paths joined to
 * its address. None for a player in `ignored`, whose picture is not trusted.
 */
export function usePlayerArt(entityId: string | undefined, ignored: string[] = []): string | undefined {
  const player = useEntity(entityId && !ignored.includes(entityId) ? entityId : undefined);
  const join = useHassUrl();
  const picture = player?.attributes.entity_picture as string | undefined;
  if (!picture) return undefined;
  return picture.startsWith('/') && join ? join(picture) : picture;
}

/** Denon's own sensors on the receiver's device, found once and compared as text so the lookup does not re-render. */
function useAudioSensors(entityId: string): Partial<Record<AudioSensor, string>> {
  const found = useHass(state => JSON.stringify(audioSensors(entityId, state.entitiesRegistryDisplay, state.devices)));
  return useMemo(() => JSON.parse(found) as Partial<Record<AudioSensor, string>>, [found]);
}

/** A reading worth showing: not "unknown" in any case, nor a blank. */
const reading = (state: string | undefined) => {
  const text = state?.trim();
  return text && !['unknown', 'unavailable', 'none'].includes(text.toLowerCase()) ? text : undefined;
};

export interface Volume {
  /** 0..1, or null for a player that does not say. */
  level: number | null;
  text: string;
  muted: boolean;
}

export interface Audio {
  on: boolean;
  volume: Volume;
  /** What the receiver renders: the mode it reports. */
  mode?: string;
  /** The source's channels, e.g. "3/2/.1". */
  format?: string;
  decoder?: string;
  signal?: string;
  sampleRate?: string;
  /** The receiver's subwoofer output: false while switched off, undefined where unknown. */
  subOutput?: boolean;
  /** The speakers the receiver says play, by its names; empty where it does not say. */
  playing: string[];
  /** The layout of those, as it writes it: "7.1.4". */
  playingLayout?: string;
  /** The source's channels as a layout, "5.1", where the receiver counts them. */
  inputLayout?: string;
}

export interface VideoSide {
  /** "4K · 60 Hz". */
  signal?: string;
  hdr?: string;
  hdrKind?: HdrKind;
  /** "YCbCr 4:2:2". */
  color?: string;
  /** "10 bit". */
  depth?: string;
}

export interface Video {
  input: VideoSide;
  output: VideoSide;
}

/**
 * What the volume player says about its sound: its volume -- in dB for a
 * Denon receiver -- the sound mode it renders in, and, where Denon's HACS
 * integration or a chosen sensor has it, what the source carries.
 */
export function useAudio(entityId: string, unit: VolumeUnit, modeEntity: string, formatEntity: string, subOutputEntity = ''): Audio {
  const language = useLanguage();
  const player = useEntity(entityId || undefined);
  const platform = useHass(state => state.entitiesRegistryDisplay[entityId]?.platform);
  const sensors = useAudioSensors(entityId);
  const dbSensor = useEntity(sensors.volume);
  const modeInfo = useEntity(sensors.modeInfo);
  const soundMode = useEntity(sensors.soundMode);
  const modeOverride = useEntity(modeEntity || undefined);
  const format = useEntity(formatEntity || sensors.format);
  const decoder = useEntity(sensors.decoder);
  const signal = useEntity(sensors.signal);
  const sampleRate = useEntity(sensors.sampleRate);
  const subOutput = useEntity(subOutputEntity || sensors.subOutput);
  const inputChannels = useEntity(sensors.inputChannels);
  const activeSpeakers = useEntity(sensors.activeSpeakers);

  const attributes = (player?.attributes ?? {}) as Record<string, unknown>;
  const rawLevel = Number(attributes.volume_level);
  const level = attributes.volume_level === undefined || !Number.isFinite(rawLevel) ? null : rawLevel;
  const db = Number(reading(dbSensor?.state));
  let text = '–';
  if (unit !== 'percent' && Number.isFinite(db)) text = `${formatNumber(db, language, 1)} dB`;
  else if (level !== null && volumeInDb(unit, platform)) text = `${formatNumber(denonDb(level), language, 1)} dB`;
  else if (level !== null) text = `${Math.round(level * 100)} %`;

  const mode =
    reading(modeOverride?.state) ??
    reading(modeInfo?.state) ??
    (attributes.sound_mode_raw as string | undefined) ??
    (attributes.sound_mode as string | undefined) ??
    reading(soundMode?.state);

  return {
    on: playerOn(player),
    volume: { level, text, muted: attributes.is_volume_muted === true },
    mode,
    format: reading(format?.state),
    decoder: reading(decoder?.state),
    // Denon's raw signal code ("12") means nothing to anyone: words only.
    signal: /[a-z]/i.test(signal?.state ?? '') ? reading(signal?.state) : undefined,
    sampleRate: reading(sampleRate?.state),
    subOutput: subOutput?.state === 'on' ? true : subOutput?.state === 'off' ? false : undefined,
    playing: Array.isArray(activeSpeakers?.attributes.channels) ? (activeSpeakers.attributes.channels as string[]) : [],
    playingLayout: layoutReading(activeSpeakers?.state),
    inputLayout: layoutReading(inputChannels?.state),
  };
}

/** A layout a receiver counts -- "7.1.4" -- and nothing else: "---" is none. */
const layoutReading = (state: string | undefined) => (/^\d+\.\d+(\.\d+)?/.test(state?.trim() ?? '') ? state!.trim() : undefined);

/**
 * What the receiver passes through for the picture, where Denon's HACS
 * integration reports it: the signal, its HDR, its colour format and depth,
 * coming in and going out.
 */
export function useVideo(entityId: string): Video {
  const sensors = useAudioSensors(entityId);
  const videoIn = useEntity(sensors.videoIn);
  const videoOut = useEntity(sensors.videoOut);
  const hdrIn = useEntity(sensors.hdrIn);
  const hdrOut = useEntity(sensors.hdrOut);
  const colorIn = useEntity(sensors.colorIn);
  const colorOut = useEntity(sensors.colorOut);
  const depthIn = useEntity(sensors.depthIn);
  const depthOut = useEntity(sensors.depthOut);
  const side = (signal?: string, hdr?: string, color?: string, depth?: string): VideoSide => ({
    signal: formatVideoSignal(signal),
    hdr: formatHdr(hdr),
    hdrKind: hdrKind(hdr),
    color: formatColorSpace(color),
    depth: formatPixelDepth(depth),
  });
  return {
    input: side(videoIn?.state, hdrIn?.state, colorIn?.state, depthIn?.state),
    output: side(videoOut?.state, hdrOut?.state, colorOut?.state, depthOut?.state),
  };
}
