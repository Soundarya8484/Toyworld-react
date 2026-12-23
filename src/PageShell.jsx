import React, { useEffect } from 'react';
import Header from './Components/Header';
import Footer from './Components/Footer';

export default function PageShell({ children, config, standalone = false }) {
  useEffect(() => {
    if (config?.title) document.title = config.title;
    const links = [];
    const scripts = [];
    (config?.css || []).forEach((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = href; link.dataset.toyworldPageStyle = 'true';
      document.head.appendChild(link); links.push(link);
    });
    let cancelled = false;
    const loadScripts = async () => {
      for (const src of (config?.scripts || [])) {
        if (cancelled) return;
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = src; script.async = false;
          script.onload = resolve; script.onerror = resolve;
          document.body.appendChild(script); scripts.push(script);
        });
      }
      if (!cancelled) {
        document.dispatchEvent(new Event('DOMContentLoaded'));
        window.dispatchEvent(new Event('load'));
      }
    };
    loadScripts();
    return () => {
      cancelled = true;
      links.forEach((el) => el.remove());
      scripts.forEach((el) => el.remove());
    };
  }, [config]);

  return standalone ? <>{children}</> : <><Header />{children}<Footer /></>;
}
