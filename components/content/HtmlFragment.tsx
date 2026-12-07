type Props = { html: string };

/** Renders a cleaned legacy HTML fragment 1:1. */
export function HtmlFragment({ html }: Props) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
