import Header from "components/layout/Header";
import Navbar from "components/layout/Navbar";
import React from "react";
import { Link } from "react-router-dom";
import { HELP_SECTIONS, HelpSection, HelpSubsection } from "./constants";

/**
 * Renders an individual list item, potentially with nested subitems.
 * Extracted to reduce function nesting depth.
 * 
 * @param {Object} props - Component props.
 * @param {string | { text: string; subitems: string[] }} props.item - The item to render.
 * @param {number} props.index - The index of the item for key generation.
 * @returns {JSX.Element} The rendered list item.
 */
const HelpListItem: React.FC<{ item: string | { text: string; subitems: string[] }; index: number }> = ({ item, index }) => {
  if (typeof item === 'string') {
    return <li key={index + 1}>{item}</li>;
  }

  return (
    <li key={index + 1}>
      {item.text}
      <ul>
        {item.subitems.map((subitem, sidx) => (
          <li key={`subitem-${index}-${sidx}`}>{subitem}</li>
        ))}
      </ul>
    </li>
  );
};

/**
 * Renders a list of help items (either 'list' or 'ordered-list').
 * 
 * @param {Object} props - Component props.
 * @param {Array} props.items - The items to render.
 * @param {string} props.type - The list type ('list' or 'ordered-list').
 * @returns {JSX.Element} The rendered list.
 */
const HelpList: React.FC<{ items: any[]; type: 'list' | 'ordered-list' }> = ({ items, type }) => {
  const ListTag = type === 'ordered-list' ? 'ol' : 'ul';
  
  return (
    <ListTag>
      {items.map((item, idx) => (
        <HelpListItem key={idx} item={item} index={idx} />
      ))}
    </ListTag>
  );
};

/**
 * Renders an individual help section based on its type.
 * 
 * @param {Object} props - Component props.
 * @param {HelpSection} props.section - The section configuration.
 * @returns {JSX.Element} The rendered section.
 */
const HelpPageSection: React.FC<{ section: HelpSection }> = ({ section }) => {
  return (
    <section className="mb-8">
      <h2 id={section.id}>{section.title}</h2>
      
      {(section.type === 'list' || section.type === 'ordered-list') && section.items && (
        <HelpList items={section.items} type={section.type} />
      )}

      {section.type === 'nested' && section.subsections && (
        <>
          {section.subsections.map((sub, idx) => (
            <div key={idx + 1} className="mb-6">
              <h3>{sub.title}</h3>
              <HelpList items={sub.items} type={sub.type} />
            </div>
          ))}
        </>
      )}

      {section.type === 'text-with-list' && (
        <>
          <p>
            {section.id === 'settings' ? (
              <>
                Open <Link to="/settings">Settings</Link> {section.text?.split('Open the settings page')[1]}
              </>
            ) : (
              section.text
            )}
          </p>
          {section.items && <HelpList items={section.items} type="list" />}
        </>
      )}

      {section.type === 'faq' && section.items && (
        <dl>
          {section.items.map((item, idx) => (
            <React.Fragment key={idx + 1}>
              <dt className="font-semibold mt-4">{item.question}</dt>
              <dd className="mt-2">{item.answer}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}
    </section>
  );
};

/**
 * The help page component.
 * Provides a user guide, feature overview, and quick start instructions for the application.
 * Uses modularized content from constants.ts for better maintainability.
 *
 * This component has been refactored to use sub-components, reducing nesting depth.
 *
 * @component
 * @returns {JSX.Element} The rendered help page.
 */
const HelpPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navbar />
      <main className="pt-16 pb-8 lg:pl-72 max-w-4xl mx-auto p-6 prose lg:prose-lg">
        <h1>Help — WorldTime</h1>

        <p>
          This Help page explains what WorldTime does and how to use the site’s
          features. It is written for end users who want to learn how to view,
          track, and manage world times.
        </p>

        {HELP_SECTIONS.map((section) => (
          <HelpPageSection key={section.id} section={section} />
        ))}

        <h2 id="contact">Contact & feedback</h2>
        <p>
          To report an issue or request a feature, use the site’s feedback link
          (footer or Settings) or contact the site owner directly.
        </p>

        <p className="mt-8">
          Want this guide as an in-app tour or printable quickstart? Contact the
          site owner or open the feedback link in Settings.
        </p>
      </main>
    </div>
  );
};

export default HelpPage;
