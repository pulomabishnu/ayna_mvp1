// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';

const schedule = vi.fn(async () => ({}));
const cancel = vi.fn(async () => ({}));
const getPending = vi.fn(async () => ({ notifications: [{ id: 1, extra: { route: 'today' } }, { id: 2, extra: { route: 'routine' } }] }));
vi.mock('@capacitor/local-notifications', () => ({ LocalNotifications: { schedule, cancel, getPending } }));
const { LocalNotifications, withSound, cancelDisabled, writeNotifyPrefs } = await import('./localNotifications.js');

describe('reminders follow her notification settings', () => {
  it('her own reminders: reminder sound, Time Sensitive, grouped', () => {
    const [n] = withSound({ notifications: [{ id: 1, extra: { route: 'routine' } }] }, {}).notifications;
    expect(n).toMatchObject({ sound: 'ayna-reminder.caf', interruptionLevel: 'timeSensitive', threadIdentifier: 'ayna-reminders', extra: { type: 'reminder' } });
  });
  it('the daily rundown has the signature sound', () => {
    const [n] = withSound({ notifications: [{ id: 1, extra: { route: 'today', rundown: true } }] }, {}).notifications;
    expect(n).toMatchObject({ sound: 'ayna-rundown.caf', interruptionLevel: 'active' });
  });
  it('nudges arrive quietly, with no sound', () => {
    const [n] = withSound({ notifications: [{ id: 1, extra: { route: 'today' } }] }, {}).notifications;
    expect(n.sound).toBeUndefined();
    expect(n.interruptionLevel).toBe('passive');
  });
  it('a category she turned off is not scheduled', async () => {
    writeNotifyPrefs({ categories: { health: false } });
    schedule.mockClear();
    await LocalNotifications.schedule({ notifications: [{ id: 1, extra: { route: 'today', rundown: true } }] });
    expect(schedule).not.toHaveBeenCalled();
    await LocalNotifications.schedule({ notifications: [{ id: 2, extra: { route: 'routine' } }] });
    expect(schedule).toHaveBeenCalledTimes(1);
    writeNotifyPrefs({});
  });
  it('sounds off: still delivered, silently', () => {
    const [n] = withSound({ notifications: [{ id: 1, extra: { route: 'routine' } }] }, { soundsEnabled: false }).notifications;
    expect(n.sound).toBeUndefined();
  });
  it('turning a category off cancels what is already waiting in it', async () => {
    cancel.mockClear();
    expect(await cancelDisabled({ categories: { health: false } })).toBe(1);
    expect(cancel).toHaveBeenCalledWith({ notifications: [{ id: 1 }] });
  });
});
