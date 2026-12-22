/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */

import {
  PortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from "next-sanity";

import { stegaClean } from "@sanity/client/stega";
import { urlForImage } from "@/sanity/lib/utils";
import { tableRows, videoEmbed } from "../../../articleBlocks";
import ResolvedLink from "@/app/components/ResolvedLink";

export default function CustomPortableText({
  className,
  value,
}: {
  className?: string;
  value: PortableTextBlock[];
}) {
  const components: PortableTextComponents = {
    block: {
      h1: ({ children, value }) => (
        // Add an anchor to the h1
        <h1 className="group relative">
          {children}
          <a
            href={`#${value?._key}`}
            className="absolute left-0 top-0 bottom-0 -ml-6 flex items-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
          </a>
        </h1>
      ),
      h2: ({ children, value }) => {
        // Add an anchor to the h2
        return (
          <h2 className="group relative">
            {children}
            <a
              href={`#${value?._key}`}
              className="absolute left-0 top-0 bottom-0 -ml-6 flex items-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </a>
          </h2>
        );
      },
    },
    types: {
      image: ({ value }) => {
        const src = urlForImage(value)?.width(1600).url();
        return src ? (
          <figure>
            <img src={src} alt={stegaClean(value.alt || "")} loading="lazy" className="mx-auto h-auto max-w-full" />
            {value.caption && <figcaption>{value.caption}</figcaption>}
          </figure>
        ) : null;
      },
      video: ({ value }) => {
        const src = videoEmbed(stegaClean(value.url));
        return src ? (
          <iframe
            className="my-8 aspect-video w-full"
            src={src}
            title={stegaClean(value.title || "Video")}
            loading="lazy"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : null;
      },
      dataTable: ({ value }) => {
        const [head, ...rows] = tableRows(stegaClean(value.data));
        if (!head) return null;
        return (
          <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label={value.caption || "Table"}>
            <table className="w-full text-left">
              {value.caption && <caption className="mb-2 text-left font-semibold">{value.caption}</caption>}
              <thead>
                <tr>
                  {head.map((cell, i) => (
                    <th key={i} scope="col" className="border bg-black/5 p-3">{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => <td key={j} className="border p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      },
    },
    marks: {
      link: ({ children, value: link }) => {
        return (
          <ResolvedLink className="refined-underline" link={link}>
            {children}
          </ResolvedLink>
        );
      },
    },
  };

  return (
    <div
      className={["prose prose-a:text-red-500 editorial-prose", className]
        .filter(Boolean)
        .join(" ")}
    >
      <PortableText components={components} value={value} />
    </div>
  );
}
