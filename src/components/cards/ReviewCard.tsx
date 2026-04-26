import { Card, CardBody } from '@/components/ui';
import type { ReviewView } from '@/lib/content/types';

const STAR = '★';

export function ReviewCard({ review }: { review: ReviewView }) {
  const stars = STAR.repeat(review.rating).padEnd(5, '☆');
  return (
    <Card elevation="soft">
      <CardBody className="flex h-full flex-col gap-3">
        <p className="text-gold" aria-label={`${review.rating}/5`}>
          {stars}
        </p>
        <blockquote className="text-cedar/90 italic">“{review.comment}”</blockquote>
        <div className="mt-auto flex items-center justify-between text-sm text-dust">
          <span className="font-medium text-cedar">{review.guestName}</span>
          <span className="text-xs uppercase tracking-wide">{review.riadName}</span>
        </div>
      </CardBody>
    </Card>
  );
}
