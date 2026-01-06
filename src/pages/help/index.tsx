import Header from "components/layout/Header";
import Navbar from "components/layout/Navbar";
import React from "react";
import { Link } from "react-router-dom";
import { HELP_SECTIONS } from "./constants";

/**
 * The help page component.
 * Provides a user guide, feature overview, and quick start instructions for the application.
 * Uses modularized content from constants.ts for better maintainability.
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
          <section key={section.id} className="mb-8">
            <h2 id={section.id}>{section.title}</h2>
            
            {section.type === 'list' && (
              <ul>
                {section.items&&section.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}

            {section.type === 'ordered-list' && (
              <ol>
                {section.items&&section.items.map((item, idx) => (
                  <li key={idx}>
                    {typeof item === 'string' ? (
                      item
                    ) : (
                      <>
                        {item.text}
                        <ul>
                          {item.subitems.map((subitem: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | null | undefined, sidx: React.Key | null | undefined) => (
                            <li key={sidx}>{subitem}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            )}

            {section.type === 'nested' && (
              <>
                {section.subsections&&section.subsections.map((sub, idx) => (
                  <div key={idx} className="mb-6">
                    <h3>{sub.title}</h3>
                    {sub.type === 'list' && (
                      <ul>
                        {sub.items.map((item, iidx) => (
                          <li key={iidx}>{typeof item === 'string' ? item : item.text}</li>
                        ))}
                      </ul>
                    )}
                    {sub.type === 'ordered-list' && (
                      <ol>
                        {sub.items.map((item, iidx) => (
                          <li key={iidx}>
                            {typeof item === 'string' ? (
                              item
                            ) : (
                              <>
                                {item.text}
                                <ul>
                                  {item.subitems.map((subitem, sidx) => (
                                    <li key={sidx}>{subitem}</li>
                                  ))}
                                </ul>
                              </>
                            )}
                          </li>
                        ))}
                      </ol>
                    )}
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
                <ul>
                  {section.items?.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {section.type === 'faq' && (
              <dl>
                {section.items&&section.items.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <dt className="font-semibold mt-4">{item.question}</dt>
                    <dd className="mt-2">{item.answer}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
          </section>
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
