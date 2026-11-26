export type TimelineItem = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  meta?: string;
  body: string;
  tags: string[];
};

export type TimelineProps = { items: TimelineItem[] };
