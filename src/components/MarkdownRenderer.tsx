import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { marked } from 'marked';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-markup'; // For XML/HTML

// Initialize Prism for syntax highlighting
marked.setOptions({
  highlight: function(code, lang) {
    const language = Prism.languages[lang] || Prism.languages.javascript;
    return Prism.highlight(code, language, lang);
  },
  langPrefix: 'language-',
});

// Custom renderer to add target="_blank" and rel="noopener noreferrer" to external links
const renderer = new marked.Renderer();
const linkRenderer = renderer.link;
renderer.link = (href, title, text) => {
  const html = linkRenderer.call(renderer, href, title, text);
  if (typeof href === 'string' && href.startsWith('http')) {
    return html.replace(/^<a /, '<a target="_blank" rel="noopener noreferrer" class="markdown-link" ');
  }
  return html.replace(/^<a /, '<a class="markdown-link" ');
};

// Custom code renderer to add copy button
const codeRenderer = renderer.code;
renderer.code = (code, lang) => {
  const highlighted = codeRenderer.call(renderer, code, lang);
  return `
    <div class="code-block-container">
      <button class="copy-button" data-code="${encodeURIComponent(code)}">Copy</button>
      ${highlighted}
    </div>
  `;
};

const MarkdownRenderer = () => {
  const { fileName } = useParams();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchMarkdown = async () => {
      setLoading(true);
      setError(null);
      try {
        const baseUrl = import.meta.env.BASE_URL || '';
        const fetchUrl = `${baseUrl}markdowns/${fileName}.md`;
        console.log('Fetching markdown:', { baseUrl, fileName, fetchUrl });
        const response = await fetch(fetchUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();
        setContent(text);
      } catch (err) {
        console.error('Error loading markdown:', err);
        setError(`Failed to load markdown content for ${fileName}.md: ${err.message}`);
        setContent(`# File Not Found\n\nThe requested file "${fileName}.md" was not found in the documentation.`);
      } finally {
        setLoading(false);
      }
    };

    fetchMarkdown();
  }, [fileName]);

  useEffect(() => {
    if (contentRef.current) {
      const copyButtons = contentRef.current.querySelectorAll('.copy-button');
      copyButtons.forEach(button => {
        button.addEventListener('click', () => {
          const codeToCopy = decodeURIComponent(button.dataset.code || '');
          navigator.clipboard.writeText(codeToCopy).then(() => {
            const originalText = button.textContent;
            button.textContent = 'Copied!';
            setTimeout(() => {
              button.textContent = originalText;
            }, 2000);
          }).catch(err => {
            console.error('Failed to copy: ', err);
          });
        });
      });
    }
  }, [content]); // Re-run when content changes

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div></div>;
  }

  if (error) {
    return <div className="text-red-500 text-center py-10">{error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 capitalize">{fileName?.replace(/_/g, ' ')}</h1>
      <div 
        ref={contentRef}
        className="prose max-w-none markdown-content"
        dangerouslySetInnerHTML={{ __html: marked(content, { renderer: renderer }) }}
      />
    </div>
  );
};

export default MarkdownRenderer;