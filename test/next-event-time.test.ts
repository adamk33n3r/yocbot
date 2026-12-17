import assert from 'node:assert/strict';
import { EventManager } from '../src/events/EventManager';
import { Days, RecurringType } from '../src/events/Event';
import { formatEventDate, formatEventTime, nextWeeklyStart, parseEventStart } from '../src/events/wallClock';

const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];

// 2023-04-11 23:30 UTC. The local clock depends on the machine zone.
const start = new Date('2023-04-11T23:30:00.000Z');
const clock = formatEventTime(start);

const decemberNow = new Date('2026-12-17T15:00:00.000Z');
const decemberNext = nextWeeklyStart(start, EVERY_DAY, decemberNow);
const julyNext = nextWeeklyStart(start, EVERY_DAY, new Date('2026-07-16T15:00:00.000Z'));

assert.equal(formatEventTime(decemberNext), clock);
assert.equal(formatEventTime(julyNext), clock);

const manager = Object.create(EventManager.prototype) as {
    calculateNextEventDateTime(event: { recurringType: RecurringType; recurringDays: number; startDate: Date }, now: Date): Date;
};
assert.equal(
    formatEventTime(manager.calculateNextEventDateTime({
        recurringType: RecurringType.WEEKLY,
        recurringDays: Days.SUNDAY | Days.MONDAY | Days.TUESDAY | Days.WEDNESDAY | Days.THURSDAY | Days.FRIDAY | Days.SATURDAY,
        startDate: start,
    }, decemberNow)),
    clock,
);

const parsed = parseEventStart(formatEventDate(start), formatEventTime(start));
assert.equal(formatEventDate(parsed), formatEventDate(start));
assert.equal(formatEventTime(parsed), clock);
