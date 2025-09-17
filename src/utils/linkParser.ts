import React from "react";

// Regular expression to match URLs
const URL_REGEX = /(https?:\/\/[^\s<>"{}|\\^`[\]]+)/gi;

export interface TextSegment {
  text: string;
  isLink: boolean;
}

/**
 * Parses text and identifies URLs, returning an array of text segments
 * where each segment is either plain text or a URL
 */
export function parseTextWithLinks(text: string): TextSegment[] {
  if (!text) return [];

  const segments: TextSegment[] = [];
  let lastIndex = 0;

  // Find all URL matches
  let match;
  while ((match = URL_REGEX.exec(text)) !== null) {
    const url = match[0];
    const startIndex = match.index;

    // Add text before the URL (if any)
    if (startIndex > lastIndex) {
      const beforeText = text.slice(lastIndex, startIndex);
      if (beforeText) {
        segments.push({ text: beforeText, isLink: false });
      }
    }

    // Add the URL as a link segment
    segments.push({ text: url, isLink: true });
    lastIndex = startIndex + url.length;
  }

  // Add remaining text after the last URL (if any)
  if (lastIndex < text.length) {
    const remainingText = text.slice(lastIndex);
    if (remainingText) {
      segments.push({ text: remainingText, isLink: false });
    }
  }

  // If no URLs were found, return the entire text as a single segment
  if (segments.length === 0) {
    segments.push({ text, isLink: false });
  }

  return segments;
}

/**
 * Renders text with clickable links as React elements
 */
export function renderTextWithLinks(
  text: string,
  isUser: boolean = false
): React.ReactNode[] {
  const segments = parseTextWithLinks(text);

  return segments.map((segment, index) => {
    if (segment.isLink) {
      const linkClassName = isUser
        ? "text-blue-200 hover:text-blue-100 underline hover:no-underline transition-colors duration-200 break-all"
        : "text-blue-600 hover:text-blue-800 underline hover:no-underline transition-colors duration-200 break-all";

      return React.createElement(
        "a",
        {
          key: index,
          href: segment.text,
          target: "_blank",
          rel: "noopener noreferrer",
          className: linkClassName,
          onClick: (e: React.MouseEvent) => {
            // Ensure the link opens in a new tab
            e.stopPropagation();
          },
        },
        segment.text
      );
    } else {
      return segment.text;
    }
  });
}
