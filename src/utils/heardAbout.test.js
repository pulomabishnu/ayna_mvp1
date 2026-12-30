import { describe, expect, it } from 'vitest';
import { HEARD_ABOUT_OPTIONS, heardAboutMetadata, heardAboutUsLabel } from './heardAbout.js';
import { recordNewAccount } from './analyticsIdentity.js';
import { isValidUsZip } from '../mobile/data/intakeModel.js';

describe('heardAboutMetadata', () => {
  it('is empty when nothing (or something unknown) is picked', () => {
    expect(heardAboutMetadata('')).toEqual({});
    expect(heardAboutMetadata('billboard')).toEqual({});
  });
  it('stores the choice, and the text only for Other', () => {
    expect(heardAboutMetadata('tiktok', 'ignored')).toEqual({ heard_about: 'tiktok' });
    expect(heardAboutMetadata('other', '  a   podcast ')).toEqual({ heard_about: 'other', heard_about_other: 'a podcast' });
    expect(heardAboutMetadata('other', '')).toEqual({ heard_about: 'other' });
  });
  it('offers Depop, and sign-up analytics accepts it', () => {
    expect(heardAboutMetadata('depop')).toEqual({ heard_about: 'depop' });
    expect(heardAboutUsLabel('depop')).toBe('Depop');
    const events = [];
    recordNewAccount({ capture: (name, props) => events.push([name, props]) }, { id: 'depop-test', user_metadata: { heard_about: 'depop' } });
    expect(events.find(([name]) => name === 'signed_up')[1].heard_about_source).toBe('depop');
  });
  it('offers Other last', () => {
    expect(HEARD_ABOUT_OPTIONS.at(-1).value).toBe('other');
  });
});

describe('isValidUsZip', () => {
  it('accepts five digits only', () => {
    expect(isValidUsZip('10027')).toBe(true);
    expect(isValidUsZip('1')).toBe(false);
    expect(isValidUsZip('1002')).toBe(false);
    expect(isValidUsZip('00000')).toBe(false);
    expect(isValidUsZip('')).toBe(false);
    expect(isValidUsZip('1002a')).toBe(false);
  });
});
