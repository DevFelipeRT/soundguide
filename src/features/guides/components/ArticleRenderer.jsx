import { useTranslation } from 'react-i18next'

import { HighlightBlock } from '@/components/HighlightBlock'
import { localizeBlocks } from '@/lib/localize'
import { getHeadingAnchorId } from '@/features/guides/lib/articleAnchors'

/**
 * Maps a Guide's ordered `content` array to per-block sub-components via one
 * internal `type` switch, co-located in this single file (design.md
 * Component Decision "ArticleRenderer") — the four Content Block types are a
 * small, closed set defined together in the data contract, so one switch
 * keeps the type → component mapping in one legible place. Each sub-component
 * is pure and prop-driven; the `highlight` branch delegates to
 * design-foundation's `HighlightBlock` rather than reimplementing it.
 */

function SectionHeading({ id, text }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-xl font-semibold text-foreground">
      {text}
    </h2>
  );
}

function Paragraph({ text }) {
  return <p className="text-muted-foreground">{text}</p>;
}

function ListBlock({ items }) {
  return (
    <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * @param {object} props
 * @param {object[]} props.content - Ordered array of typed Content Block objects.
 */
function ArticleRenderer({ content }) {
  const { i18n } = useTranslation()
  const localizedContent = localizeBlocks(content, i18n.language)

  return (
    <div className="flex flex-col gap-4">
      {localizedContent.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return (
              <SectionHeading
                key={`${block.type}-${index}`}
                id={getHeadingAnchorId(index)}
                text={block.text} />
            );
          case 'paragraph':
            return <Paragraph key={`${block.type}-${index}`} text={block.text} />;
          case 'list':
            return <ListBlock key={`${block.type}-${index}`} items={block.items} />;
          case 'highlight':
            return (
              <HighlightBlock key={`${block.type}-${index}`}>
                <HighlightBlock.Title>{block.title}</HighlightBlock.Title>
                <HighlightBlock.Description>{block.text}</HighlightBlock.Description>
              </HighlightBlock>
            );
          default:
            // Defensive no-op: an unrecognized block type renders nothing
            // rather than throwing (design.md Component Decision "ArticleRenderer").
            return null;
        }
      })}
    </div>
  );
}

export { ArticleRenderer }
