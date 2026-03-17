import React from 'react';

interface EditorRendererProps {
  content: string;
}

export default function EditorRenderer({ content }: EditorRendererProps) {
  if (!content) return null;

  // Add drop-cap to the first paragraph if it exists
  let enhancedContent = content.replace(/^<p>/, '<p class="drop-cap">');

  // Inject IDs into headings for TOC linking
  enhancedContent = enhancedContent.replace(/<(h[23])>(.*?)<\/\1>/gi, (match, tag, text) => {
    const id = text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-");
    return `<${tag} id="${id}">${text}</${tag}>`;
  });

  return (
    <div 
      className="prose-luxury leading-relaxed"
      dangerouslySetInnerHTML={{ __html: enhancedContent }}
    />
  );
}
