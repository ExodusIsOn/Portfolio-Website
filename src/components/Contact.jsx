import { useState } from 'react';
import { CONFIG } from '../config.js';
import { Page, Title } from './ui.jsx';

export default function Contact() {
  const c = CONFIG.contact;
  const [copied, setCopied] = useState(false);
  const [phoneCopyStatus, setPhoneCopyStatus] = useState('');

  function done() {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      done();
    } catch (e) {
      // Fallback for browsers/contexts where the Clipboard API is blocked
      try {
        const t = document.createElement('textarea');
        t.value = CONFIG.email;
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
        done();
      } catch (e2) {}
    }
  }

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(c.workContact.phone);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = c.workContact.phone;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      let copied = false;
      try {
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        textarea.remove();
      }
      if (!copied) {
        setPhoneCopyStatus('Unable to copy number');
        setTimeout(() => setPhoneCopyStatus(''), 1800);
        return;
      }
    }

    setPhoneCopyStatus('Copied to clipboard');
    setTimeout(() => setPhoneCopyStatus(''), 1800);
  }

  return (
    <Page>
      <Title text={c.title} />
      <div className="enter">
        <section className="sec">
          <h2>Email</h2>
          <div>
            <a className="mail" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
            <div>
              <button className="copy" type="button" onClick={copy} aria-live="polite">
                {copied ? 'Copied to clipboard' : 'Copy email address'}
              </button>
            </div>
          </div>
        </section>

        <section className="sec">
          <h2>Phone</h2>
          <button className="contact-copy" type="button" onClick={copyPhone} aria-live="polite">
            {phoneCopyStatus || c.workContact.label}
          </button>
        </section>

        <section className="sec">
          <h2>Elsewhere</h2>
          <ul className="social">
            {c.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Page>
  );
}
