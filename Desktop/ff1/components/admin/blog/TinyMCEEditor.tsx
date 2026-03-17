"use client";

import { Editor } from '@tinymce/tinymce-react';
import { useRef } from 'react';

interface TinyMCEEditorProps {
  value: string;
  onChange: (content: string) => void;
  height?: number;
}

export default function TinyMCEEditor({ value, onChange, height = 500 }: TinyMCEEditorProps) {
  const editorRef = useRef<any>(null);

  const handleEditorChange = (content: string) => {
    onChange(content);
  };

  return (
    <div className="border border-[var(--color-platinum)] rounded-sm overflow-hidden shadow-sm focus-within:ring-1 focus-within:ring-[var(--color-blush)] transition-all">
      <Editor
        apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
        onInit={(_evt, editor) => editorRef.current = editor}
        value={value}
        onEditorChange={handleEditorChange}
        init={{
          height: height,
          menubar: 'edit view insert format table tools help',
          plugins: [
            'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
            'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
            'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
          ],
          toolbar: 'undo redo | blocks fontfamily fontsize | ' +
            'bold italic underline | alignleft aligncenter ' +
            'alignright alignjustify | bullist numlist outdent indent | ' +
            'removeformat | image link table | code preview',
          content_style: `
            body { 
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; 
              font-size: 16px; 
              color: var(--color-obsidian);
              line-height: 1.6;
              padding: 20px;
            }
            h1, h2, h3, h4 { 
              font-family: "Cormorant Garamond", serif; 
              font-weight: 300; 
              color: var(--color-obsidian);
            }
            h1 { font-size: 2.5rem; }
            h2 { font-size: 2rem; }
            h3 { font-size: 1.75rem; }
            blockquote { 
              border-left: 3px solid var(--color-blush); 
              padding-left: 1rem; 
              font-style: italic; 
              color: #666; 
            }
          `,
          branding: false,
          promotion: false,
          skin: 'oxide',
          // Luxury skin tweaks could go here if available, but staying with standard for reliability
          statusbar: true,
          elementpath: true,
          setup: (editor: any) => {
            // WordPress-like behavior: auto focus if possible
          }
        }}
      />
    </div>
  );
}
