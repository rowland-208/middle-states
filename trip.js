/* Explicit offsets keep the schedule identical in every visitor's timezone.
   December: Eastern UTC−05 (Wilmington and Charlotte), Pacific UTC−08.
   Flight positions follow elapsed time, not live GPS. */
(function (root) {
  const trip = {
    charlotteDeparture: Date.parse('2026-12-11T08:55:00-05:00'),
    charlotteArrival: Date.parse('2026-12-11T10:21:00-05:00'),
    californiaDeparture: Date.parse('2026-12-11T12:00:00-05:00'),
    californiaArrival: Date.parse('2026-12-11T14:54:00-08:00'),
    reunion: Date.parse('2026-12-11T16:30:00-08:00'),
    points: { nc: [590, 262], charlotte: [555, 247], ca: [59, 213] },
    // Sample the same quadratic curves used by the SVG, then interpolate by
    // distance so half the flight time means half the illustrated route length.
    routePoint(from, control, to, progress) {
      const samples = [{ point: from, distance: 0 }];
      for (let i = 1; i <= 160; i++) {
        const t = i / 160;
        const point = from.map((v, axis) => (1-t)**2*v + 2*(1-t)*t*control[axis] + t*t*to[axis]);
        const previous = samples[i-1];
        samples.push({ point, distance: previous.distance + Math.hypot(point[0]-previous.point[0], point[1]-previous.point[1]) });
      }
      const distance = samples[160].distance * Math.max(0, Math.min(1, progress));
      const index = Math.max(1, samples.findIndex(sample => sample.distance >= distance));
      const a = samples[index-1], b = samples[index];
      const fraction = (distance-a.distance)/(b.distance-a.distance);
      return a.point.map((v, axis) => v + (b.point[axis]-v)*fraction);
    },
    getState(now) {
      const remaining = Math.max(0, Math.ceil((this.reunion - now) / 1000));
      const stop = now >= this.californiaArrival ? 'ca' : now >= this.charlotteArrival ? 'charlotte' : 'nc';
      let flight = null;
      if (now >= this.charlotteDeparture && now < this.charlotteArrival) flight = { to: 'charlotte', progress: (now-this.charlotteDeparture)/(this.charlotteArrival-this.charlotteDeparture) };
      if (now >= this.californiaDeparture && now < this.californiaArrival) flight = { to: 'ca', progress: (now-this.californiaDeparture)/(this.californiaArrival-this.californiaDeparture) };
      const position = flight ? (flight.to === 'charlotte'
        ? this.routePoint(this.points.nc, [580,234], this.points.charlotte, flight.progress)
        : this.routePoint(this.points.charlotte, [300,90], this.points.ca, flight.progress)) : this.points[stop];
      return { stop, flight, position, reunited: now >= this.reunion,
        hours: Math.floor(remaining / 3600), minutes: Math.floor(remaining % 3600 / 60), seconds: remaining % 60 };
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = trip;
  else root.Trip = trip;
})(globalThis);
