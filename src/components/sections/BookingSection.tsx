'use client';

import * as React from 'react';
import { Container } from '@/components/layout/Container';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ShoutHeadline } from '@/components/ui/shout-headline';
import { cn } from '@/lib/utils';
import type { BookingContent } from '@/types/content';

const TIMES: Record<string, string[]> = {
  individual: ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'],
  couples: ['10:00 AM', '2:00 PM', '4:30 PM'],
  family: ['9:30 AM', '12:30 PM', '4:00 PM'],
};

const DAY_LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function buildDays(count: number) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });
}

/** Deterministic mock availability — no two adjacent slots booked in a row. */
function isBooked(dayIdx: number, slotIdx: number) {
  return (dayIdx * 3 + slotIdx * 5) % 7 === 0;
}

/** Booking Section — date strip → session-type pills → time slots → inline confirm. Replaces the freeform contact form. */
export function BookingSection({ booking }: { booking: BookingContent }) {
  const days = React.useMemo(() => buildDays(10), []);
  const [dayIdx, setDayIdx] = React.useState(0);
  const [typeId, setTypeId] = React.useState(booking.sessionTypes[0].id);
  const [slot, setSlot] = React.useState<string | null>(null);
  const [confirmed, setConfirmed] = React.useState(false);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');

  const times = TIMES[typeId] ?? [];
  const selectedType = booking.sessionTypes.find((t) => t.id === typeId)!;
  const selectedDay = days[dayIdx];

  function chooseDay(i: number) {
    setDayIdx(i);
    setSlot(null);
    setConfirmed(false);
  }

  function chooseType(id: string) {
    setTypeId(id);
    setSlot(null);
    setConfirmed(false);
  }

  return (
    <section id="contact" className="section-bloom">
      <Container>
        <header className="mx-auto mb-12 max-w-xl text-center">
          <span className="eyebrow-bloom mb-5 rounded-pill border-2 border-charcoal-ink bg-snow px-4 py-2">{booking.eyebrow}</span>
          <h2 className="mt-5 font-display text-heading leading-[1.09]">
            <ShoutHeadline text={booking.headline} />
          </h2>
          {booking.subheadline && <p className="mt-5 font-sans text-[1.0625rem] text-charcoal-ink">{booking.subheadline}</p>}
        </header>

        <div className="mx-auto max-w-3xl rounded-lg border-2 border-charcoal-ink bg-snow p-8 sm:p-10">
          {confirmed ? (
            <div className="py-6 text-center">
              <span className="text-4xl" aria-hidden>
                🌱
              </span>
              <h3 className="mt-4 font-display text-heading-sm leading-[1.24] text-charcoal-ink">You&rsquo;re booked!</h3>
              <p className="mt-3 font-sans text-body text-charcoal-ink">
                {selectedType.label} · {DAY_LABELS[selectedDay.getDay()]}{' '}
                {selectedDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {slot}
              </p>
              <p className="mt-1 font-sans text-body text-text-muted">A confirmation email is on its way to {email}.</p>
              <Button
                className="mt-6"
                variant="ghost"
                onClick={() => {
                  setConfirmed(false);
                  setSlot(null);
                  setName('');
                  setEmail('');
                }}
              >
                Book another session
              </Button>
            </div>
          ) : (
            <>
              {/* Session type pills */}
              <div className="flex flex-wrap gap-3">
                {booking.sessionTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => chooseType(type.id)}
                    className={cn(
                      'rounded-pill border-2 border-charcoal-ink px-5 py-[10px] font-sans text-[0.875rem] font-bold transition-colors',
                      typeId === type.id ? 'bg-ember-orange text-charcoal-ink' : 'bg-snow text-charcoal-ink hover:bg-peach-paper',
                    )}
                  >
                    {type.label} <span className="font-medium opacity-70">· {type.duration}</span>
                  </button>
                ))}
              </div>

              {/* Date strip */}
              <div className="mt-8 overflow-x-auto pb-1">
                <div className="flex min-w-max gap-2">
                  {days.map((date, i) => (
                    <button
                      key={i}
                      onClick={() => chooseDay(i)}
                      className={cn(
                        'flex min-w-[64px] flex-col items-center gap-1 rounded-sm border-2 border-charcoal-ink px-3 py-3 transition-colors',
                        dayIdx === i ? 'bg-charcoal-ink text-peach-paper' : 'bg-snow text-charcoal-ink hover:bg-peach-paper',
                      )}
                    >
                      <span className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.1em]">
                        {i === 0 ? 'Today' : DAY_LABELS[date.getDay()]}
                      </span>
                      <span className="font-display text-[1.375rem] leading-none">{date.getDate()}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slots */}
              <div className="mt-8 flex flex-wrap gap-3">
                {times.map((time, i) => {
                  const booked = isBooked(dayIdx, i);
                  return (
                    <button
                      key={time}
                      disabled={booked}
                      onClick={() => setSlot(time)}
                      className={cn(
                        'rounded-pill border-2 px-5 py-[10px] font-sans text-[0.875rem] font-bold transition-colors',
                        booked
                          ? 'cursor-not-allowed border-charcoal-ink/25 text-charcoal-ink/35 line-through'
                          : slot === time
                            ? 'border-charcoal-ink bg-charcoal-ink text-peach-paper'
                            : 'border-charcoal-ink bg-snow text-charcoal-ink hover:bg-mint-wash',
                      )}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>

              {/* Inline confirm form */}
              {slot && (
                <form
                  className="mt-8 flex flex-col gap-4 border-t-2 border-charcoal-ink/15 pt-8 sm:flex-row sm:items-end"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setConfirmed(true);
                  }}
                >
                  <div className="flex-1">
                    <label htmlFor="booking-name" className="mb-2 block font-sans text-[0.875rem] font-bold text-charcoal-ink">
                      Full name
                    </label>
                    <Input id="booking-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
                  </div>
                  <div className="flex-1">
                    <label htmlFor="booking-email" className="mb-2 block font-sans text-[0.875rem] font-bold text-charcoal-ink">
                      Email
                    </label>
                    <Input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                  <Button type="submit">Confirm {slot}</Button>
                </form>
              )}
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
