import { addDays, format, getDay, getHours, getMinutes, parse, setHours, setMinutes, setSeconds } from 'date-fns';

// Copy the start clock onto the next date so 7:30 stays 7:30 across daylight saving.
const DATE_FORMAT = 'MM/dd/yy';
const TIME_FORMAT = 'HH:mm';

export function formatEventDate(date: Date): string {
    return format(date, DATE_FORMAT);
}

export function formatEventTime(date: Date): string {
    return format(date, TIME_FORMAT);
}

export function parseEventStart(dateText: string, timeText: string): Date {
    return parse(`${dateText} ${timeText}`, `${DATE_FORMAT} ${TIME_FORMAT}`, new Date());
}

export function nextWeeklyStart(startDate: Date, weekdays: readonly number[], now: Date): Date {
    const searchFrom = startDate.getTime() > now.getTime() ? startDate : now;
    const searchWeekday = getDay(searchFrom);
    const candidates = weekdays.map(target => {
        const delta = (target - searchWeekday + 7) % 7;
        let when = atStartClock(addDays(searchFrom, delta), startDate);
        if (when.getTime() <= now.getTime()) {
            when = atStartClock(addDays(searchFrom, delta + 7), startDate);
        }
        return when;
    });
    candidates.sort((a, b) => a.getTime() - b.getTime());
    const next = candidates[0];
    if (!next) {
        throw new Error('Weekly event has no days selected');
    }
    return next;
}

function atStartClock(day: Date, startDate: Date): Date {
    return setSeconds(setMinutes(setHours(day, getHours(startDate)), getMinutes(startDate)), 0);
}
