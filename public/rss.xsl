<?xml version="1.0" encoding="utf-8"?>
<!-- Renders /rss.xml and /feed.xml as a readable page when opened in a browser,
     in the blog's minima colours. Feed readers ignore it. (2026-12-11) -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="utf-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <title>RSS feed · <xsl:value-of select="/rss/channel/title" /></title>
        <style>
          body { margin: 0; background: rgb(247,242,236); color: #111; font: 18px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
          header { background: #212228; line-height: 60px; }
          header div { max-width: 760px; margin: 0 auto; padding: 0 30px; }
          header a { color: #8ed4a6; font-size: 30px; letter-spacing: -1px; text-decoration: none; }
          main { max-width: 760px; margin: 0 auto; padding: 30px; }
          a { color: #2a7ae2; }
          .note { background: #fff; border: 1px solid #e0d8cc; border-radius: 6px; padding: 16px 20px; margin-bottom: 30px; }
          .note h1 { font-size: 24px; margin: 0 0 8px; font-weight: 600; display: flex; align-items: center; gap: 10px; }
          .note p { margin: 0 0 8px; }
          .note svg { fill: #f26522; }
          .url { display: flex; gap: 8px; margin-top: 12px; }
          .url code { flex: 1; background: #f4f1ec; border: 1px solid #e0d8cc; border-radius: 4px; padding: 6px 10px; font-size: 15px; overflow-x: auto; white-space: nowrap; }
          .url button { font: inherit; font-size: 15px; padding: 4px 14px; border: 1px solid #2a7ae2; border-radius: 4px; background: #2a7ae2; color: #fff; cursor: pointer; }
          ul { list-style: none; padding: 0; }
          li { margin-bottom: 24px; }
          .meta { color: #828282; font-size: 14px; }
          li h3 { margin: 0; font-size: 22px; font-weight: 400; }
          li p { margin: 4px 0 0; }
        </style>
      </head>
      <body>
        <header><div><a href="/"><xsl:value-of select="/rss/channel/title" /></a></div></header>
        <main>
          <div class="note">
            <h1>
              <svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true"><path d="M12.8 16C12.8 8.978 7.022 3.2 0 3.2V0c8.777 0 16 7.223 16 16h-3.2zM2.194 11.61c1.21 0 2.195.985 2.195 2.196 0 1.21-.99 2.194-2.2 2.194C.98 16 0 15.017 0 13.806c0-1.21.983-2.195 2.194-2.195zM10.606 16h-3.11c0-4.113-3.383-7.497-7.496-7.497v-3.11c5.818 0 10.606 4.79 10.606 10.607z"></path></svg>
              Subscribe via RSS
            </h1>
            <p>This is the blog's RSS feed. Paste the link below into any feed reader (Feedly, Inoreader, NetNewsWire, Thunderbird…) and new posts show up there by themselves. No account, no email.</p>
            <div class="url">
              <code id="feed-url">https://antimatter543.github.io/rss.xml</code>
              <button type="button" id="copy">Copy</button>
            </div>
          </div>
          <ul>
            <xsl:for-each select="/rss/channel/item">
              <li>
                <span class="meta"><xsl:value-of select="substring(pubDate, 6, 11)" /></span>
                <h3><a href="{link}"><xsl:value-of select="title" /></a></h3>
                <p><xsl:value-of select="description" disable-output-escaping="yes" /></p>
              </li>
            </xsl:for-each>
          </ul>
          <p><a href="/">← Back to the blog</a></p>
        </main>
        <script>
          var b = document.getElementById('copy');
          b.addEventListener('click', function () {
            navigator.clipboard.writeText(document.getElementById('feed-url').textContent).then(function () {
              b.textContent = 'Copied';
              setTimeout(function () { b.textContent = 'Copy'; }, 1600);
            });
          });
        </script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
