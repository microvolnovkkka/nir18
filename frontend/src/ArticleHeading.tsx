import { date, topicLabel } from "./shared";

type Props = {
  title: string;
  direction?: string;
  subtopic?: string;
  author: string;
  updatedAt?: string;
};

export function ArticleHeading({
  title,
  direction,
  subtopic,
  author,
  updatedAt,
}: Props) {
  return (
    <>
      {direction && <p className="eyebrow">{direction}</p>}
      <h1>{title}</h1>
      <p className="byline">
        {author} ·{" "}
        {updatedAt
          ? "Обновлено " + date(updatedAt)
          : "Дата будет назначена при публикации"}
      </p>
      {subtopic && (
        <p className="subtopic topic-meta">Подтема · {topicLabel(subtopic)}</p>
      )}
    </>
  );
}
