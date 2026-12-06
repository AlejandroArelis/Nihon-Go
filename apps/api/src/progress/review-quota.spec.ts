import { HttpException } from '@nestjs/common';
import { MAX_REVIEWS_PER_DAY, ReviewQuota } from './review-quota.js';

describe('ReviewQuota', () => {
  it('corta al llegar al tope del día y se reinicia al día siguiente', () => {
    const quota = new ReviewQuota();
    let now = new Date('2026-12-06T10:00:00Z');
    quota.now = () => now;
    for (let i = 0; i < MAX_REVIEWS_PER_DAY; i++) quota.take(1);
    expect(() => quota.take(1)).toThrow(HttpException);
    expect(() => quota.take(2)).not.toThrow();
    now = new Date('2026-12-07T00:00:01Z');
    expect(() => quota.take(1)).not.toThrow();
  });
});
