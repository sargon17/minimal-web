// One entry per website. Each rule hides the elements that match its selector,
// or adds its own `css` when it changes the layout instead.
// `on` is the default; the popup saves your own choice per rule.
// To add a website: add an entry here and add its URL to "matches" in manifest.json.
const SITES = {
  // X moved to a new page in November 2026: no more data-testid or r-* classes.
  // The rules use roles, labels, links, data-* attributes and X's own CSS variables (--x-*).
  x: {
    name: "X",
    hosts: ["x.com", "twitter.com"],
    rules: [
      // The menu column is the sticky block that holds [data-rail-overflow] (the links and the post button).
      { id: "logo", label: "X logo", on: true, selector: ':has(> [data-rail-overflow]) > div:has(> a[aria-label="X"][href="/home"])' },
      { id: "explore", label: "Explore link", on: false, selector: 'nav[aria-label="Primary"] a[href="/explore"]' },
      { id: "notifications", label: "Notifications link", on: false, selector: 'nav[aria-label="Primary"] a[href="/notifications"]' },
      { id: "messages", label: "Chat (messages) link", on: false, selector: 'nav[aria-label="Primary"] :is(a[href="/i/chat"], a[href="/messages"])' },
      { id: "grokNav", label: "Grok link", on: true, selector: 'nav[aria-label="Primary"] a[href="/i/grok"]' },
      { id: "premium", label: "Premium link", on: true, selector: 'nav[aria-label="Primary"] a[href="/i/premium_sign_up"]' },
      { id: "verifiedOrgs", label: "Verified Orgs link", on: true, selector: 'nav[aria-label="Primary"] a[href="/i/verified-orgs-signup"]' },
      { id: "communities", label: "Communities link", on: true, selector: 'nav[aria-label="Primary"] a[href$="/communities"]' },
      { id: "jobs", label: "Jobs link", on: true, selector: 'nav[aria-label="Primary"] a[href="/jobs"]' },
      { id: "lists", label: "Lists link", on: false, selector: 'nav[aria-label="Primary"] a[href$="/lists"]' },
      { id: "bookmarks", label: "Bookmarks link", on: false, selector: 'nav[aria-label="Primary"] a[href="/i/bookmarks"]' },
      { id: "calls", label: "Calls link", on: true, selector: 'nav[aria-label="Primary"] a[href*="/calls"]' },
      { id: "creatorStudio", label: "Creator Studio link", on: true, selector: 'nav[aria-label="Primary"] :is(a[href*="creator" i], a[href="/i/account_analytics"])' },
      { id: "postButton", label: "post button in menu", on: false, selector: 'div:has(> #sidebar-compose-post)' },
      // Home: the composer block above the timeline. Post page: the reply box inside the post.
      {
        id: "composer",
        label: "post and reply composer",
        on: true,
        selector: 'main [data-media-upload-dropzone]:has(> form), main article div:has(> [data-media-upload-dropzone] > form)',
      },
      // Only the header of the home timeline; other pages keep their tabs.
      { id: "homeTabs", label: "home tab bar (For you, Following, pinned)", on: true, selector: 'main:has([id^="urt:home"]) header[data-page-header]' },
      { id: "chatDrawer", label: "floating chat button", on: true, selector: '[data-slot="xds-dock-window"]:has(> [data-slot="xds-dock-panel"][aria-label="Chat"])' },
      // The menu sits in a page block that X caps at 1280px and centers; let the block fill the window.
      {
        id: "menuLeft",
        label: "Move the menu to the left edge",
        on: true,
        css: 'body > div:has(main) { max-width: none !important; margin-left: 0 !important; margin-right: 0 !important; }',
      },
      {
        id: "menuSmall",
        label: "Make the menu items and account smaller",
        on: true,
        css: 'nav[aria-label="Primary"] { zoom: 0.8; } :has(> [data-rail-overflow]) button[aria-label="Account menu"] { zoom: 0.65; }',
      },
      { id: "noColumnLines", label: "Remove the lines beside the timeline", on: true, css: 'body > div:has(main) main { border-left-width: 0 !important; border-right-width: 0 !important; }' },
      // X sizes the column and the timeline inside it with these two variables.
      {
        id: "wideColumn",
        label: "Make the timeline wider",
        on: true,
        css: 'body > div:has(main) { --x-main-column-width: 750px !important; } main { --x-timeline-max-width: 750px !important; }',
      },
      // X draws a divider (border-b) only after a post that is not connected to the next one in a thread.
      // Swap that divider for space, so threads stay joined and separate posts get room.
      {
        id: "postGaps",
        label: "Replace the lines between posts with space",
        on: true,
        css: 'main ul > li [data-navigation-stop].border-b { border-bottom-width: 0 !important; margin-bottom: 56px !important; }',
      },
      // The dark theme paints its background with --x-bg-primary (#000); the sticky headers mix it with transparency.
      {
        id: "softBlack",
        label: "Make the background less dark",
        on: true,
        css: '[data-theme="dark"] { --x-bg-primary: #121212 !important; } html[data-theme="dark"], html[data-theme="dark"] body { background-color: #121212 !important; }',
      },
      // Hidden but kept in the page, so the search box inside it can still show in the menu.
      // With the sidebar gone, a right margin as wide as the menu keeps the timeline in the middle of the window.
      {
        id: "sidebar",
        label: "Hide the right sidebar (trends, who to follow)",
        on: true,
        css: [
          'body > div:has(main) aside { visibility: hidden !important; position: absolute !important; width: 0 !important; height: 0 !important; }',
          'body > div:has(main) div:has(> main):has(> aside) { grid-template-columns: minmax(0, 1fr) !important; max-width: none !important; }',
          '@media (min-width: 1280px) { body > div:has(main) div:has(> main):has(> aside) { margin-right: 256px !important; } }',
        ].join(" "),
      },
      // Move the sidebar search box to the top of the menu, styled like the YouTube one.
      // CSS anchor positioning pins it to the menu links, so it also fits when the X logo shows.
      // The search page has its own box in the timeline, so the sidebar has none there.
      {
        id: "searchInMenu",
        label: "Move the search box into the menu",
        on: true,
        css: [
          // Below 1280px X shrinks the menu to icons, too narrow for the box.
          '@media (min-width: 1280px) {',
          '[data-rail-overflow] { anchor-name: --minimal-web-menu; }',
          'body:has(aside form[role="search"]) [data-rail-overflow] { padding-top: 50px !important; }',
          'aside div:has(> form[role="search"]) { visibility: visible !important; position: fixed !important; position-anchor: --minimal-web-menu; top: calc(anchor(top) + 12px) !important; left: calc(anchor(left) + 12px) !important; width: calc(anchor-size(width) - 24px) !important; z-index: 30 !important; background: transparent !important; }',
          '}',
          'aside [data-slot="xds-combobox-input-group"] { height: 32px !important; min-height: 0 !important; padding: 0 10px !important; background: rgba(255, 255, 255, 0.06) !important; border: 0 !important; border-radius: 8px !important; box-shadow: none !important; }',
          'aside [data-slot="xds-combobox-input-group"]:focus-within { background: rgba(255, 255, 255, 0.1) !important; }',
          'aside [data-slot="xds-combobox-input-group"] > svg[data-icon="icon-search"] { display: none !important; }',
          'aside [data-slot="xds-combobox-input"] { font-size: 13px !important; }',
        ].join(" "),
      },
      {
        id: "grokPosts",
        label: "Grok buttons on posts",
        on: true,
        selector: 'span:has(> button[aria-label="Explain this post"]), [data-slot="xds-dock-window"]:has(> [data-slot="xds-dock-panel"][aria-label="Grok"])',
      },
      { id: "views", label: "view counts", on: true, selector: '[role="group"] a[href$="/analytics"]' },
      {
        id: "counts",
        label: "reply, repost and like counts",
        on: false,
        selector: ["reply", "retweet", "like"]
          .map((action) => `[role="group"] [data-engagement-action="${action}"] span:has(> .x-animated-count-visual)`)
          .join(", "),
      },
    ],
  },
  youtube: {
    name: "YouTube",
    hosts: ["youtube.com"],
    rules: [
      // The menu column must shrink with the zoom (240px × 0.85), or a gap stays before the videos.
      {
        id: "menuSmall",
        label: "Make the menu items smaller",
        on: true,
        // The menu items then fill the column at 12px from each side, the same as the search bar.
        css: [
          "ytd-guide-renderer { zoom: 0.85; width: 240px !important; }",
          "ytd-app { --ytd-persistent-guide-width: 204px !important; } #guide { --app-drawer-width: 204px !important; }",
          "ytd-guide-section-renderer { padding-left: 14px !important; padding-right: 14px !important; }",
          "ytd-guide-entry-renderer, ytd-guide-collapsible-entry-renderer { width: auto !important; }",
        ].join(" "),
      },
      { id: "menuButton", label: "menu button (☰)", on: true, selector: "#masthead #start #guide-button" },
      // Places the search bar at the top of the menu and removes its inner margins so it fits 180px.
      {
        id: "searchInMenu",
        label: "Move the search bar into the menu",
        on: true,
        // Only while the menu is docked; on the watch page the search stays in the top bar.
        css: [
          "#masthead #center { position: fixed; top: 60px; left: 12px; width: 180px; height: 36px; margin: 0; }",
          "#masthead #center yt-searchbox { margin-left: 0 !important; padding: 0 !important; }",
          "#masthead #center .ytSearchboxComponentInputWrapper { flex: 1 !important; }",
          "#masthead #center .ytSearchboxComponentInputContainer { flex: 1 !important; }",
          "#masthead #center .ytSearchboxComponentInputBox { margin-left: 0 !important; }",
          "#masthead #center .ytSearchboxComponentSearchButton { width: 40px !important; }",
          "#guide-inner-content { padding-top: 48px !important; }",
        ]
          .map((rule) => `ytd-app[guide-persistent-and-visible] ${rule}`)
          .join(" "),
      },
      // Arc-like search: one soft rounded field, no border, no search button (Enter searches), smaller clear button.
      {
        id: "minimalSearch",
        label: "Make the search bar minimal",
        on: true,
        css: [
          "#masthead #center .ytSearchboxComponentInputBox { background: rgba(255, 255, 255, 0.06) !important; border: 0 !important; border-radius: 8px !important; height: 32px !important; padding: 0 10px !important; box-shadow: none !important; }",
          "#masthead #center .ytSearchboxComponentInputBox:focus-within { background: rgba(255, 255, 255, 0.1) !important; }",
          "#masthead #center .ytSearchboxComponentInput { font-size: 13px !important; }",
          "#masthead #center .ytSearchboxComponentInputContainer { align-items: center !important; }",
          "#masthead #center .ytSearchboxComponentSearchButton, #masthead #center .ytSearchboxComponentInnerSearchIcon { display: none !important; }",
          "#masthead #center .ytSearchboxComponentClearButton { width: 24px !important; height: 24px !important; }",
          "#masthead #center .ytSearchboxComponentClearButton .ytIconWrapperHost, #masthead #center .ytSearchboxComponentClearButton .yt-icon-shape { width: 16px !important; height: 16px !important; }",
        ].join(" "),
      },
      // Shrinks the top bar to the menu column and starts the page at the top.
      // Only while the menu is docked, so the watch page keeps its normal top bar.
      {
        id: "noTopBar",
        label: "Remove the empty top bar",
        on: true,
        css: [
          "ytd-app[guide-persistent-and-visible] #masthead-container { width: 204px !important; }",
          "ytd-app[guide-persistent-and-visible] ytd-page-manager { margin-top: 0 !important; }",
          "ytd-app[guide-persistent-and-visible] #frosted-glass { display: none !important; }",
          // Lines the logo up with the menu icons at 22px; the logo icon keeps 16px of space for the hidden menu button.
          "ytd-app[guide-persistent-and-visible] #masthead #start { padding-left: 6px !important; }",
          "ytd-app[guide-persistent-and-visible] #masthead #start #logo-icon { padding-left: 0 !important; }",
        ].join(" "),
      },
      // Not tested live: the test account had no members-only shelf, so this matches several badge markers.
      {
        id: "membersShelf",
        label: "members-only video shelves",
        on: true,
        selector: 'ytd-rich-section-renderer:has(.badge-style-type-members-only, [class*="members-only"], [class*="membership"], [class*="commerce"])',
      },
      { id: "subscriptions", label: "Subscriptions link", on: true, selector: 'ytd-guide-entry-renderer:has(a[href="/feed/subscriptions"])' },
      { id: "youHeading", label: '"You" heading in the menu', on: true, selector: 'ytd-guide-entry-renderer:has(a[href="/feed/you"])' },
      { id: "noMenuDividers", label: "Remove the lines in the menu", on: true, css: "ytd-guide-section-renderer { border-bottom-width: 0 !important; }" },
      // YouTube sets these variables inline on the grid; !important wins over inline styles.
      {
        id: "denseGrid",
        label: "Show 5 videos per row",
        on: true,
        css: "ytd-rich-grid-renderer { --ytd-rich-grid-items-per-row: 5 !important; --ytd-rich-grid-item-margin: 12px !important; --ytd-rich-grid-row-margin: 20px !important; }",
      },
      { id: "create", label: "Create button", on: true, selector: "#masthead #end #buttons > ytd-button-renderer" },
      { id: "voiceSearch", label: "voice search button", on: true, selector: "#voice-search-button" },
      { id: "notifications", label: "notifications bell", on: true, selector: "ytd-notification-topbar-button-renderer" },
      {
        id: "chips",
        label: "topic filter bar on Home",
        on: true,
        selector: "ytd-feed-filter-chip-bar-renderer",
      },
      // The blurred bar behind the masthead is twice as tall when the filter bar shows.
      { id: "chipsSpace", label: "Remove the space of the topic filter bar", on: true, css: "#frosted-glass.with-chipbar { height: 56px !important; }" },
      // The masthead has a transform, so `fixed` is relative to it; 100vh still reaches the window bottom.
      // The masthead must sit above the menu (z-index 2021) or the menu catches the clicks.
      {
        id: "avatarBottom",
        label: "Move the account button to the bottom left",
        on: true,
        // Only while the menu is docked; on the watch page it would cover the comments.
        css: "ytd-app[guide-persistent-and-visible] #masthead-container { z-index: 2022 !important; } ytd-app[guide-persistent-and-visible] #masthead #end ytd-topbar-menu-button-renderer { position: fixed; left: 8px; top: calc(100vh - 64px); }",
      },
      {
        id: "shorts",
        label: "all Shorts",
        on: true,
        selector: [
          "ytd-rich-section-renderer:has([is-shorts])",
          "ytd-reel-shelf-renderer",
          'grid-shelf-view-model:has(a[href^="/shorts/"])',
          'ytd-rich-item-renderer:has(a[href^="/shorts/"])',
          'ytd-video-renderer:has(a[href^="/shorts/"])',
          // The menu entry and the channel tab have no link, only an English title.
          'ytd-guide-entry-renderer:has(a[title="Shorts"])',
          'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])',
          'yt-tab-shape[tab-title="Shorts"]',
        ].join(", "),
      },
      // In theater mode the chat gets its own column; give that space back to the video.
      // should-stamp-chat limits this to live pages, so other side panels (transcript) still work elsewhere.
      {
        id: "liveChat",
        label: "live chat",
        on: true,
        selector: [
          "ytd-live-chat-frame",
          "ytd-watch-flexy[should-stamp-chat][fixed-panels] #panels-full-bleed-container",
        ].join(", "),
      },
      {
        id: "liveChatSpace",
        label: "Give the live chat space to the video",
        on: true,
        css: "ytd-watch-flexy[should-stamp-chat][fixed-panels] #player-full-bleed-container { width: 100% !important; }",
      },
      { id: "moreFromYouTube", label: "More from YouTube", on: true, selector: 'ytd-guide-section-renderer:has(a[href="/premium"])' },
      { id: "explore", label: "Explore", on: true, selector: 'ytd-guide-section-renderer:has(a[href^="/feed/storefront"])' },
      { id: "reportHistory", label: "Report history", on: true, selector: 'ytd-guide-section-renderer:has(a[href="/reporthistory"])' },
      { id: "footer", label: "menu footer links", on: true, selector: "ytd-guide-renderer #footer" },
    ],
  },
  // The ARM on-call plan (Piano reperibilità), a React + Tailwind page with no test ids.
  // The rules use the section ids (#miei-turni, #calendario-turni), aria-labels, title attributes and Tailwind classes.
  // Scripts mark what CSS cannot find (today, day or night, past shifts) with data-minimal-web-* attributes.
  reperibilita: {
    name: "Piano reperibilità",
    hosts: ["giovannilombi.github.io"],
    rules: [
      {
        id: "fullWidth",
        label: "Use the full width of the window",
        on: true,
        css: "#root > .min-h-screen > header > div, #root main { max-width: none !important; }",
      },
      { id: "updatedAt", label: '"Aggiornato alle" time', on: true, selector: "#root > .min-h-screen > header .ml-auto > span.text-xs" },
      {
        id: "plainNav",
        label: "Show the section links as plain text",
        on: true,
        css: [
          'nav[aria-label="Sezioni"] button { background: transparent !important; box-shadow: none !important; color: var(--color-slate-500) !important; }',
          'nav[aria-label="Sezioni"] button[aria-current="page"] { color: var(--color-slate-900) !important; font-weight: 600 !important; }',
        ].join(" "),
      },
      // The ARMANI wordmark in place of "Piano reperibilità - ARM". Public-domain SVG from Wikimedia Commons (File:Armani_logo.svg).
      // It is a mask, so it takes the text colour.
      {
        id: "armaniLogo",
        label: "Show the Armani logo instead of the app name",
        on: true,
        css: [
          "#root > .min-h-screen > header > div > span:first-child { font-size: 0 !important; display: inline-block; width: 75px; height: 18px; background: var(--color-slate-900); mask: url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 249 60"><path d="m153.005 38.708 8.33-24.22 8.134 24.22h-16.464ZM63.212 28.084H58.71V4.932h3.738c6.62 0 11.065 4.265 11.065 12.149 0 4.339-3.39 11.003-10.301 11.003ZM12.728 38.708l8.328-24.22 8.135 24.22H12.728Zm235.5-33.776V2.945H220.22v1.987h4.349v38.24L198.464 2.946h-12.147v1.987h4.334v51.272h-7.52L164.204.52l-19.541 55.685h-7.245V4.932h4.354V2.945h-11.487l-14.48 42.012-15.187-42.012H89.35v1.987h4.343v51.272h-8.622c-2.44 0-4.577-2.182-4.577-5.883v-8.086c0-6.197-2.005-11.385-8.201-13.145 5.39-1.635 9.154-6.797 9.154-12.315 0-7.856-5.853-13.83-17.168-13.83H47.278v1.987h4.337v51.273h-8.762L23.926.518 4.384 56.204H.532v1.987H11.45v-1.987H6.625l5.45-15.547h17.747l5.197 15.547H28.35v1.987h37.075v-1.986H58.71V30.072h4.502c6.573 0 9.88 2.695 9.88 9.09v4.742c0 11.263 7.409 14.287 11.447 14.287h15.871v-1.987h-4.732V10.796l17.815 47.986L130.322 9.37v46.834h-4.345v1.987h25.75v-1.987h-4.824l5.45-15.547H170.1l5.197 15.547h-6.669v1.987h28.37v-1.987h-4.364V7.766L226.553 60V4.932h10.23v51.272h-4.349v1.987h15.795v-1.987h-4.35V4.932h4.35-.001Z"/></svg>') + "\") center / contain no-repeat; }",
          "#root > .min-h-screen > header > div > span:first-child > span { display: none !important; }",
        ].join(" "),
      },
      // "Guida" and the account button lose their outlines and fills; the account button keeps only the avatar (no name, role or ▾).
      {
        id: "plainHeaderButtons",
        label: "Show Guida and the account button without outlines",
        on: true,
        css: [
          "#root > .min-h-screen > header button[aria-haspopup=dialog] { background: transparent !important; box-shadow: none !important; color: var(--color-slate-600) !important; padding-left: 8px !important; padding-right: 8px !important; }",
          "#root > .min-h-screen > header button[aria-haspopup=dialog]:hover { color: var(--color-slate-900) !important; }",
          "#root > .min-h-screen > header button[aria-haspopup=menu] { box-shadow: none !important; background: transparent !important; }",
          "#root > .min-h-screen > header button[aria-haspopup=menu] > span.leading-tight, #root > .min-h-screen > header button[aria-haspopup=menu] > span:last-child:not(:first-child) { display: none !important; }",
        ].join(" "),
      },
      // Lucide icons before the section links.
      {
        id: "navIcons",
        label: "Add icons to the section links",
        on: true,
        // A margin, not a gap: when shortLinks hides the link text, the text is still a flex item and would add a second gap.
        css: [
          'nav[aria-label="Sezioni"] button { display: inline-flex !important; align-items: center; }',
          'nav[aria-label="Sezioni"] button::before { content: ""; flex: none; width: 16px; height: 16px; margin-right: 8px; background: currentColor; mask: center / contain no-repeat; }',
          `nav[aria-label="Sezioni"] button:nth-child(1)::before { mask-image: ${lucide("calendar")}; }`,
          `nav[aria-label="Sezioni"] button:nth-child(2)::before { mask-image: ${lucide("clipboard-list")}; }`,
        ].join(" "),
      },
      // "Calendario turni" → "Calendario", "I miei interventi" → "Interventi".
      {
        id: "shortLinks",
        label: 'Shorten the section links to "Calendario" and "Interventi"',
        on: true,
        css: [
          'nav[aria-label="Sezioni"] button { font-size: 0 !important; }',
          'nav[aria-label="Sezioni"] button::after { font-size: 14px; }',
          'nav[aria-label="Sezioni"] button:nth-child(1)::after { content: "Calendario"; }',
          'nav[aria-label="Sezioni"] button:nth-child(2)::after { content: "Interventi"; }',
        ].join(" "),
      },
      // The header becomes a sidebar on the left: logo at the top, the section links below it, Guida and the avatar at the bottom.
      // The account menu then opens upwards. A short shadow of a few pixels, not a line, separates it from the page.
      // The page keeps the app's mx-auto; auto margins shrink a grid item to its content, so they go to 0.
      {
        id: "sidebar",
        label: "Turn the header into a left sidebar",
        on: true,
        css: [
          "#root > .min-h-screen:has(> header) { display: grid !important; grid-template-columns: 200px minmax(0, 1fr); }",
          "#root > .min-h-screen > header { position: sticky !important; top: 0; height: 100vh; border-bottom-width: 0 !important; box-shadow: 1px 0 3px rgb(0 0 0 / 0.08); }",
          "#root > .min-h-screen > main { margin-left: 0 !important; margin-right: 0 !important; }",
          "#root > .min-h-screen > header > div { height: 100%; flex-direction: column; flex-wrap: nowrap !important; align-items: stretch !important; gap: 28px !important; padding: 24px 16px 16px !important; }",
          "#root > .min-h-screen > header > div > span:first-child { margin-left: 8px; }",
          'nav[aria-label="Sezioni"] { flex-direction: column; flex-wrap: nowrap !important; gap: 2px !important; }',
          'nav[aria-label="Sezioni"] button { width: 100%; padding: 6px 8px !important; border-radius: 6px !important; }',
          'nav[aria-label="Sezioni"] button:hover { background: var(--color-slate-100) !important; }',
          "#root > .min-h-screen > header .ml-auto { margin: auto 0 0 !important; justify-content: space-between; }",
          "#root > .min-h-screen > header [role=menu] { right: auto !important; left: 0; top: auto; bottom: calc(100% + 4px); margin-top: 0 !important; }",
          "#root main:has(> #calendario-turni) { height: 100vh !important; }",
        ].join(" "),
      },
      // A button at the top of the sidebar folds it to icons only (64px) and back. The choice stays in this site's localStorage.
      {
        id: "sidebarCollapse",
        label: "Let the sidebar fold to icons only",
        on: true,
        css: [
          "#root > .min-h-screen > header [data-minimal-web-sidebar-toggle] { display: grid !important; place-items: center; position: absolute; top: 20px; right: 12px; width: 28px; height: 28px; border-radius: 6px; color: var(--color-slate-500); }",
          "#root > .min-h-screen > header [data-minimal-web-sidebar-toggle]:hover { background: var(--color-slate-100); color: var(--color-slate-900); }",
          "#root > .min-h-screen > header [data-minimal-web-sidebar-toggle] svg { width: 16px; height: 16px; }",
          "html[data-minimal-web-sidebar=collapsed] #root > .min-h-screen:has(> header) { grid-template-columns: 64px minmax(0, 1fr) !important; }",
          "html[data-minimal-web-sidebar=collapsed] #root > .min-h-screen > header [data-minimal-web-sidebar-toggle] { right: 18px; }",
          "html[data-minimal-web-sidebar=collapsed] #root > .min-h-screen > header > div { padding-left: 12px !important; padding-right: 12px !important; padding-top: 64px !important; }",
          "html[data-minimal-web-sidebar=collapsed] #root > .min-h-screen > header > div > span:first-child { display: none !important; }",
          'html[data-minimal-web-sidebar=collapsed] nav[aria-label="Sezioni"] button { justify-content: center; font-size: 0 !important; }',
          'html[data-minimal-web-sidebar=collapsed] nav[aria-label="Sezioni"] button::before { margin-right: 0 !important; }',
          'html[data-minimal-web-sidebar=collapsed] nav[aria-label="Sezioni"] button::after { display: none !important; }',
          "html[data-minimal-web-sidebar=collapsed] #root > .min-h-screen > header .ml-auto { flex-direction: column; align-items: center !important; gap: 12px !important; }",
          "html[data-minimal-web-sidebar=collapsed] #root > .min-h-screen > header button[aria-haspopup=dialog] { font-size: 0 !important; gap: 0 !important; }",
        ].join(" "),
        setup(isOn) {
          const key = "minimal-web-sidebar";
          let collapsed = false;
          try {
            collapsed = localStorage.getItem(key) === "collapsed";
          } catch {}
          const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>';
          const sync = () => {
            const state = collapsed && isOn() ? "collapsed" : null;
            if (document.documentElement.dataset.minimalWebSidebar !== (state ?? undefined)) {
              if (state) document.documentElement.dataset.minimalWebSidebar = state;
              else delete document.documentElement.dataset.minimalWebSidebar;
            }
            const box = document.querySelector("#root > .min-h-screen > header > div");
            if (!box) return;
            let button = box.querySelector(":scope > [data-minimal-web-sidebar-toggle]");
            if (!button) {
              button = document.createElement("button");
              button.type = "button";
              button.dataset.minimalWebSidebarToggle = "";
              button.style.display = "none"; // only this rule's CSS shows it
              button.innerHTML = icon;
              button.addEventListener("click", () => {
                collapsed = !collapsed;
                try {
                  localStorage.setItem(key, collapsed ? "collapsed" : "open");
                } catch {}
                sync();
              });
              box.append(button);
            }
            const label = collapsed ? "Apri la barra laterale" : "Chiudi la barra laterale";
            if (button.ariaLabel !== label) {
              button.ariaLabel = label;
              button.title = label;
            }
            // With the labels hidden, a hover shows them.
            for (const link of document.querySelectorAll('nav[aria-label="Sezioni"] button')) {
              const text = link.textContent.trim();
              if (link.title !== text) link.title = text;
            }
          };
          onPageChange(sync);
        },
      },
      // The account menu: no profile and team tags, no description; icons on the items; "Guida del tuo profilo" becomes "Guida";
      // "Esci" (the red item) gets a light red background on hover.
      {
        id: "plainAccountMenu",
        label: "Simplify the account menu and add icons",
        on: true,
        css: [
          "#root > .min-h-screen > header [role=menu] > div:first-child > div.mt-2, #root > .min-h-screen > header [role=menu] > div:first-child > div.mt-1 { display: none !important; }",
          // A margin, not a gap: the hidden text of "Guida del tuo profilo" is still a flex item and would add a second gap.
          "#root > .min-h-screen > header [role=menu] button[role=menuitem] { display: flex !important; align-items: center; }",
          '#root > .min-h-screen > header [role=menu] button[role=menuitem]::before { content: ""; flex: none; width: 16px; height: 16px; margin-right: 10px; background: currentColor; mask: center / contain no-repeat; }',
          `#root > .min-h-screen > header [role=menu] button[role=menuitem]:nth-of-type(1)::before { mask-image: ${lucide("book-open")}; }`,
          '#root > .min-h-screen > header [role=menu] button[role=menuitem]:nth-of-type(1) { font-size: 0 !important; }',
          '#root > .min-h-screen > header [role=menu] button[role=menuitem]:nth-of-type(1)::after { content: "Guida"; font-size: 14px; }',
          `#root > .min-h-screen > header [role=menu] button[role=menuitem]:nth-of-type(2)::before { mask-image: ${lucide("key-round")}; }`,
          `#root > .min-h-screen > header [role=menu] button[role=menuitem].text-red-700::before { mask-image: ${lucide("log-out")}; }`,
          "#root > .min-h-screen > header [role=menu] button[role=menuitem].text-red-700:hover { background: oklch(97.1% 0.013 17.38) !important; }",
        ].join(" "),
      },
      // The Guida panel, in the look of the rest of the page. A click outside or Escape closes it, so the × goes.
      // Header: only "Guida"; no icon, profile tag, description or section tabs.
      // Steps: the number as plain text, more space between them, no pills or boxes; step 5 as a list, step 6 (FAQ) as an accordion.
      // Notes: no left border. Step 1: the note first, then a shorter text (the script swaps it), no example.
      {
        id: "plainGuide",
        label: "Simplify the Guida panel",
        on: true,
        css: [
          "aside[aria-labelledby=guida-titolo] > header > div > span:first-child, aside[aria-labelledby=guida-titolo] > header p, aside[aria-labelledby=guida-titolo] > header button[aria-label], aside[aria-labelledby=guida-titolo] nav[aria-label] { display: none !important; }",
          "aside[aria-labelledby=guida-titolo] > header { border-bottom-width: 0 !important; padding-bottom: 0 !important; }",
          "#guida-titolo { font-size: 0 !important; }",
          "#guida-titolo > span { display: none !important; }",
          '#guida-titolo::before { content: "Guida"; font-size: 24px; font-weight: 700; }',
          "aside[aria-labelledby=guida-titolo] section > h3 { gap: 8px !important; }",
          "aside[aria-labelledby=guida-titolo] section > h3 > span { display: inline !important; width: auto !important; height: auto !important; background: transparent !important; color: inherit !important; font-size: inherit !important; border-radius: 0 !important; }",
          'aside[aria-labelledby=guida-titolo] section > h3 > span::after { content: "."; }',
          "aside[aria-labelledby=guida-titolo] div.border-l-2 { border-left-width: 0 !important; }",
          "aside[aria-labelledby=guida-titolo] figure { box-shadow: none !important; background: var(--color-slate-100) !important; }",
          // Step 1: no "Nell'app" example; the note "In reperibilità sei a disposizione…" comes first, under the title.
          "#guida-turni figure { display: none !important; }",
          "#guida-turni .mt-4 { display: flex; flex-direction: column; gap: 16px; }",
          "#guida-turni .mt-4 > * { margin-top: 0 !important; }",
          "#guida-turni .mt-4 > div.border-l-2 { order: -1; }",
          // More space between the steps.
          "aside[aria-labelledby=guida-titolo] section { padding-top: 40px !important; padding-bottom: 40px !important; }",
          // Step 2: the three answers as plain titles, without the number circles and pills.
          "#guida-compila ol > li > span:first-child { display: none !important; }",
          "#guida-compila ol > li .font-medium > span { display: inline !important; padding: 0 !important; background: transparent !important; box-shadow: none !important; border-width: 0 !important; font-size: 14px !important; font-weight: 600 !important; color: var(--color-slate-900) !important; }",
          "#guida-compila ol > li .font-medium > span svg { display: none !important; }",
          // Step 3: the flow without status pills or boxes: title and description, arrows between them.
          "#guida-approvazione ol > li > div .mb-1\\.5 { display: none !important; }",
          "#guida-approvazione ol > li > div { background: transparent !important; box-shadow: none !important; border-width: 0 !important; padding: 0 !important; }",
          "#guida-approvazione ol > li > div > div.font-semibold { font-size: 14px !important; }",
          "#guida-approvazione ol > li > div > div:last-child:not(.font-semibold) { font-size: 13px !important; }",
          "#guida-approvazione ol { column-gap: 16px !important; }",
          "#guida-approvazione span.rounded-md { padding: 0 !important; background: transparent !important; box-shadow: none !important; border-width: 0 !important; font-size: inherit !important; font-weight: 600 !important; color: var(--color-slate-900) !important; }",
          // Step 5: the two cards as a plain bullet list.
          "#guida-pagato .mt-4 > .grid { display: block !important; padding-left: 20px; list-style: disc; }",
          "#guida-pagato .mt-4 > .grid > div { display: list-item !important; padding: 0 !important; background: transparent !important; box-shadow: none !important; border-radius: 0 !important; }",
          "#guida-pagato .mt-4 > .grid > div + div { margin-top: 8px; }",
          "#guida-pagato .mt-4 > .grid > div > div:last-child { font-size: 14px !important; margin-top: 0 !important; }",
          // Step 6: an accordion. Every question starts closed; a click (or Enter) opens or closes its answer.
          "#guida-faq dl { display: block !important; }",
          "#guida-faq dl > div { border-bottom: 1px solid var(--color-slate-200); }",
          "#guida-faq dl > div > dt { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 0; cursor: pointer; user-select: none; }",
          '#guida-faq dl > div > dt::after { content: ""; flex: none; width: 16px; height: 16px; background: var(--color-slate-500); mask: center / contain no-repeat; transition: transform 150ms ease; }',
          `#guida-faq dl > div > dt::after { mask-image: ${lucide("chevron-down")}; }`,
          "#guida-faq dl > div[data-minimal-web-open] > dt::after { transform: rotate(180deg); }",
          "#guida-faq dl > div:not([data-minimal-web-open]) > dd { display: none !important; }",
          "#guida-faq dl > div > dd { margin: 0 0 14px !important; }",
          // Step 1 text: the script adds the new paragraph and marks the old one.
          "#guida-turni [data-minimal-web-replaced] { display: none !important; }",
          "#guida-turni [data-minimal-web-text] { display: block !important; }",
        ].join(" "),
        setup(isOn) {
          const strong = (text) => {
            const b = document.createElement("strong");
            b.className = "font-semibold text-slate-900";
            b.textContent = text;
            return b;
          };
          const sync = () => {
            const section = document.getElementById("guida-turni");
            if (!section) return;
            // A new paragraph next to the app's own one, which stays in place (hidden), so React still finds its nodes.
            const old = section.querySelector(".mt-4 > p:first-child");
            if (old && !old.hasAttribute("data-minimal-web-replaced")) {
              old.setAttribute("data-minimal-web-replaced", "");
              const text = document.createElement("p");
              text.className = old.className;
              text.dataset.minimalWebText = "";
              text.style.display = "none"; // only this rule's CSS shows it
              text.append(
                "Il turno di ", strong("Giorno"), " (sabati, domeniche e festivi) va dalle 09:00 alle 18:00; quello di ",
                strong("Notte"), " dalle 18:00 alle 09:00 del giorno dopo.",
              );
              old.after(text);
            }
            // FAQ: each question becomes a button that opens or closes its answer.
            for (const question of document.querySelectorAll("#guida-faq dl > div > dt:not([role])")) {
              question.setAttribute("role", "button");
              question.tabIndex = 0;
              question.setAttribute("aria-expanded", "false");
            }
          };
          onPageChange(sync);
          const toggle = (event) => {
            const question = event.target.closest?.("#guida-faq dl > div > dt");
            if (!question || !isOn()) return;
            if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            const open = question.parentElement.toggleAttribute("data-minimal-web-open");
            question.setAttribute("aria-expanded", String(open));
          };
          document.addEventListener("click", toggle);
          document.addEventListener("keydown", toggle);
        },
      },
      // The account menu closes on a click outside through a full-window layer (fixed inset-0).
      // The header's backdrop-blur makes the header the box of that layer, so it only covered the header. A solid header needs no blur.
      {
        id: "menuClosesOutside",
        label: "Close the account menu on a click outside it",
        on: true,
        css: "#root > div > header { backdrop-filter: none !important; background: white !important; }",
      },
      // The calendar in the wide column, "I miei turni" in a narrow one on its right. space-y-4 spaces the sections with margin-top.
      {
        id: "twoColumns",
        label: "Put my shifts right of the calendar",
        on: true,
        css: [
          "#root main:has(> #miei-turni):has(> #calendario-turni) { display: grid !important; grid-template-columns: minmax(0, 1fr) 240px; gap: 32px; align-items: start; }",
          "#root main > #calendario-turni { grid-column: 1; grid-row: 1; }",
          "#root main > #miei-turni { grid-column: 2; grid-row: 1; }",
          "#root main > #miei-turni, #root main > #calendario-turni { margin-top: 0 !important; }",
        ].join(" "),
      },
      {
        id: "myShiftsList",
        label: "Show my shifts as a plain list without lines, date above time",
        on: true,
        css: [
          "#miei-turni { background: transparent !important; border-width: 0 !important; box-shadow: none !important; }",
          "#miei-turni > header, #miei-turni > div { padding-left: 4px !important; padding-right: 4px !important; }",
          "#miei-turni ul { display: flex !important; flex-direction: column; gap: 0 !important; }",
          "#miei-turni li { flex-direction: column; align-items: flex-start !important; background: transparent !important; box-shadow: none !important; border-radius: 0 !important; padding: 8px 0 !important; }",
          "#miei-turni > header { border-bottom-width: 0 !important; }",
          "#miei-turni li > span.ml-auto { display: none !important; }",
          "#miei-turni li.text-blue-950 { color: var(--color-slate-900) !important; }",
        ].join(" "),
      },
      // Past shifts are the rows with a "passato" tag (span.ml-auto). The button shows them again.
      {
        id: "hidePastShifts",
        label: "Fold my past shifts behind a button",
        on: true,
        css: [
          "#miei-turni:not([data-minimal-web-show-past]) li:has(> span.ml-auto) { display: none !important; }",
          "#miei-turni [data-minimal-web-past-button] { display: block !important; margin-bottom: 4px; padding: 4px 0; font-size: 13px; color: var(--color-slate-500); }",
          "#miei-turni [data-minimal-web-past-button]:hover { color: var(--color-slate-900); }",
        ].join(" "),
        setup(isOn) {
          const sync = () => {
            const section = document.getElementById("miei-turni");
            const list = section?.querySelector("ul");
            if (!list) return;
            const past = list.querySelectorAll("li:has(> span.ml-auto)").length;
            let button = section.querySelector("[data-minimal-web-past-button]");
            if (!button) {
              button = document.createElement("button");
              button.type = "button";
              button.dataset.minimalWebPastButton = "";
              button.style.display = "none"; // only this rule's CSS shows it
              button.addEventListener("click", () => {
                if (isOn()) section.toggleAttribute("data-minimal-web-show-past");
                sync();
              });
              list.before(button);
            }
            const shown = section.hasAttribute("data-minimal-web-show-past");
            const text = past === 0 ? "" : shown ? `▾ Nascondi i turni passati` : `▸ ${past} turni passati`;
            if (button.textContent !== text) button.textContent = text;
            button.hidden = past === 0;
          };
          onPageChange(sync);
        },
      },
      { id: "calendarTitle", label: "calendar title and subtitle", on: true, selector: "#calendario-turni > header" },
      { id: "myShiftsSubtitle", label: '"5 turni nel periodo" line', on: true, selector: "#miei-turni > header p" },
      // Tailwind v4 reads every colour from a --color-* variable. Point the blue-grey slate ones at Tailwind's neutral greys.
      // The rules below use var(--color-slate-*) too, so they follow this rule.
      {
        id: "neutralColors",
        label: "Use neutral greys instead of blue-grey",
        on: true,
        css: ":root { " + [["50", 98.5], ["100", 97], ["200", 92.2], ["300", 87], ["400", 70.8], ["500", 55.6], ["600", 43.9], ["700", 37.1], ["800", 26.9], ["900", 20.5], ["950", 14.5]].map(([step, l]) => `--color-slate-${step}: oklch(${l}% 0 0) !important;`).join(" ") + " }",
      },
      { id: "neutralBackground", label: "Make the page background light grey (neutral-100)", on: true, css: "#root > .min-h-screen, body { background: oklch(97% 0 0) !important; }" },
      { id: "noCalendarCard", label: "Remove the card around the calendar", on: true, css: "#calendario-turni { background: transparent !important; border-width: 0 !important; box-shadow: none !important; } #calendario-turni > div.p-5 { padding: 16px 0 0 !important; }" },
      // One month at a time. The heading shows the month in bold and the year in normal weight, with my shift count below.
      // The buttons on the right are one group, like a shadcn/ui ButtonGroup of outline buttons: ‹, Oggi (only away from this month), ›.
      // The script marks the month on show with data-minimal-web-current and adds the bar.
      {
        id: "monthPicker",
        label: "Show one month at a time with ‹ Oggi › buttons",
        on: true,
        css: [
          "#calendario-turni .space-y-8 > * { margin-top: 0 !important; }",
          "#calendario-turni .space-y-8 > :not([data-minimal-web-current]), #calendario-turni .space-y-8 > section > :first-child, #calendario-turni .space-y-8 > div { display: none !important; }",
          "#calendario-turni [data-minimal-web-months] { display: flex !important; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 28px; }",
          "#calendario-turni [data-minimal-web-months] h4 { margin: 0; font-size: 24px; line-height: 32px; color: var(--color-slate-900); }",
          "#calendario-turni [data-minimal-web-months] h4 b { font-weight: 700; }",
          "#calendario-turni [data-minimal-web-months] h4 span { font-weight: 400; }",
          "#calendario-turni [data-minimal-web-months] p { margin: 2px 0 0; font-size: 14px; color: var(--color-slate-500); }",
          // The group: outline buttons, 32px high, inner corners square, one shared border between buttons.
          "#calendario-turni [data-minimal-web-months] [role=group] { display: flex; border-radius: 6px; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); }",
          "#calendario-turni [data-minimal-web-months] button { display: inline-flex; align-items: center; justify-content: center; height: 32px; min-width: 32px; padding: 0 12px; margin: 0; font-size: 14px; font-weight: 500; color: var(--color-slate-900); background: white; border: 1px solid var(--color-slate-200); border-radius: 0; }",
          "#calendario-turni [data-minimal-web-months] button[aria-label] { padding: 0; }",
          "#calendario-turni [data-minimal-web-months] button + button { border-left-width: 0; }",
          "#calendario-turni [data-minimal-web-months] button:first-child { border-radius: 6px 0 0 6px; }",
          "#calendario-turni [data-minimal-web-months] button:last-child { border-radius: 0 6px 6px 0; }",
          "#calendario-turni [data-minimal-web-months] button[hidden] { display: none; }",
          "#calendario-turni [data-minimal-web-months] button:hover:not(:disabled) { background: var(--color-slate-100); }",
          "#calendario-turni [data-minimal-web-months] button:disabled { color: var(--color-slate-300); cursor: default; }",
          "#calendario-turni [data-minimal-web-months] svg { width: 16px; height: 16px; }",
        ].join(" "),
        setup(isOn) {
          let chosen = null; // month label picked with the buttons
          let bar;
          const months = () => [...document.querySelectorAll("#calendario-turni .space-y-8 > *")].filter((m) => m.querySelector("h3"));
          const labelOf = (m) => m.querySelector("h3").textContent.trim();
          // Lucide's chevron icons, so the arrows sit in the middle of the button (the ‹ › characters do not).
          const chevron = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
          const sync = () => {
            const list = months();
            if (!list.length) return;
            const today = new Date().toLocaleDateString("it-IT", { month: "long", year: "numeric" }).toLowerCase();
            const find = (label) => list.findIndex((m) => labelOf(m).toLowerCase() === label?.toLowerCase());
            const todayIndex = find(today);
            let index = find(chosen);
            if (index < 0) index = Math.max(todayIndex, 0);
            list.forEach((m, i) => {
              if (m.hasAttribute("data-minimal-web-current") !== (i === index)) m.toggleAttribute("data-minimal-web-current", i === index);
            });
            if (!bar) {
              bar = document.createElement("div");
              bar.dataset.minimalWebMonths = "";
              bar.style.display = "none"; // only this rule's CSS shows it
              bar.innerHTML =
                '<div><h4><b></b> <span></span></h4><p></p></div>' +
                '<div role="group" aria-label="Mese">' +
                `<button type="button" data-step="-1" aria-label="Mese precedente">${chevron("m15 18-6-6 6-6")}</button>` +
                '<button type="button" data-step="0">Oggi</button>' +
                `<button type="button" data-step="1" aria-label="Mese successivo">${chevron("m9 18 6-6-6-6")}</button>` +
                "</div>";
              bar.addEventListener("click", (event) => {
                const button = event.target.closest("button");
                if (!button || !isOn()) return;
                const step = Number(button.dataset.step);
                const now = months();
                const i = now.findIndex((m) => m.hasAttribute("data-minimal-web-current")) + step;
                chosen = step === 0 ? null : now[i] ? labelOf(now[i]) : chosen;
                sync();
              });
            }
            const container = list[0].parentElement;
            // Only move the bar when it is not on the page yet: moving it whenever something else sits next to it would start a loop.
            if (bar.parentElement !== container.parentElement) container.before(bar);
            const [back, todayButton, next] = bar.querySelectorAll("button");
            back.disabled = index === 0;
            next.disabled = index === list.length - 1;
            todayButton.hidden = todayIndex < 0 || index === todayIndex;
            const set = (el, text) => el.textContent !== text && (el.textContent = text);
            const [month, year] = labelOf(list[index]).split(" ");
            set(bar.querySelector("h4 b"), month);
            set(bar.querySelector("h4 span"), year ?? "");
            set(bar.querySelector("p"), list[index].querySelector("h3 + span")?.textContent.trim() ?? "");
            document.dispatchEvent(new CustomEvent("minimal-web-month"));
          };
          onPageChange(sync);
        },
      },
      // "I miei turni" says how many of my shifts are left in the month on show (the current month without the picker).
      // My shifts are the cells with "Sei di turno"; past days have the opacity-60 class.
      {
        id: "smartTitle",
        label: "Count my shifts left in the month on show",
        on: true,
        // Under the month heading in place of "3 tuoi turni"; without the month picker, in place of the "I miei turni" title.
        css: [
          "[data-minimal-web-title] { font-size: 0 !important; }",
          "#miei-turni > header h2[data-minimal-web-title]::before { content: attr(data-minimal-web-title); font-size: 18px; }",
          "[data-minimal-web-months] p[data-minimal-web-title]::before { content: attr(data-minimal-web-title); font-size: 14px; }",
          // The shift column keeps its "I miei turni" title.
          "#root main:has([data-minimal-web-months]) #miei-turni > header { border-bottom-width: 0 !important; padding-top: 22px !important; padding-bottom: 4px !important; }",
          "#root main:has([data-minimal-web-months]) #miei-turni > header h2 { font-size: 16px !important; font-weight: 600 !important; }",
        ].join(" "),
        setup() {
          const sync = () => {
            // Under the month heading the month is already on show, so the line leaves it out.
            const line = document.querySelector("#calendario-turni [data-minimal-web-months] p");
            const heading = document.querySelector("#miei-turni > header h2");
            if (line) heading?.removeAttribute("data-minimal-web-title");
            const title = line ?? heading;
            if (!title) return;
            const today = new Date().toLocaleDateString("it-IT", { month: "long", year: "numeric" }).toLowerCase();
            const months = [...document.querySelectorAll("#calendario-turni .space-y-8 > *")].filter((m) => m.querySelector("h3"));
            const month = months.find((m) => m.hasAttribute("data-minimal-web-current")) ?? months.find((m) => m.querySelector("h3").textContent.trim().toLowerCase() === today);
            if (!month) return;
            const name = month.querySelector("h3").textContent.trim().split(" ")[0].toLowerCase();
            const mine = [...month.querySelectorAll('.grid > div.border:has(div[title="Sei di turno"])')];
            const left = mine.filter((cell) => !cell.classList.contains("opacity-60")).length;
            const turni = (n) => (n === 1 ? "1 turno" : `${n} turni`);
            const where = line ? "" : ` a ${name}`;
            const text = left
              ? `${left === 1 ? "1 turno rimasto" : `${left} turni rimasti`} da fare${where}`
              : mine.length
                ? `${turni(mine.length)}${where}, ${mine.length === 1 ? "svolto" : "tutti svolti"}`
                : `Nessun turno${where}`;
            if (title.dataset.minimalWebTitle !== text) title.dataset.minimalWebTitle = text;
          };
          onPageChange(sync);
          document.addEventListener("minimal-web-month", sync);
        },
      },
      // Day cells: the same clear square for every day, light lines only between them (none on the outer edge).
      // The blank squares before the 1st and after the last day (empty divs) get the same lines.
      // Past days fade their content, not their lines.
      {
        id: "calendarGrid",
        label: "Draw the calendar as a grid with lines",
        on: true,
        css: [
          "#calendario-turni .overflow-x-auto .grid { gap: 0 !important; padding-bottom: 0 !important; }",
          "#calendario-turni .overflow-x-auto .grid > div.border { border-width: 0 1px 1px 0 !important; border-style: solid !important; border-color: var(--color-slate-200) !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important; opacity: 1 !important; overflow: hidden; }",
          "#calendario-turni .overflow-x-auto .grid:not(:first-child) > div:empty { border: 0 solid var(--color-slate-200); border-width: 0 1px 1px 0; }",
          "#calendario-turni .overflow-x-auto .grid > div:is(.border, :empty):nth-child(8) { border-right-width: 0 !important; }",
          "#calendario-turni .overflow-x-auto > div > .grid:last-child > div:is(.border, :empty) { border-bottom-width: 0 !important; }",
          "#calendario-turni .overflow-x-auto .grid > div.border.opacity-60 > * { opacity: 0.5; }",
          "#calendario-turni .overflow-x-auto .grid:first-child { padding-bottom: 4px !important; }",
          "#calendario-turni .overflow-x-auto .grid > div.border > div:first-child > span:first-child { font-size: 18px !important; line-height: 1.4 !important; }",
        ].join(" "),
      },
      // The page fits the window: no page scroll. A week row is 1/6 of the height (a month has at most 6 weeks), so every day square has the same size in every month.
      {
        id: "fullHeight",
        label: "Fit the calendar to the window height",
        on: true,
        css: [
          "#root main:has(> #calendario-turni) { height: calc(100vh - var(--app-header-h, 57px)); }",
          "#root main:has(> #miei-turni):has(> #calendario-turni) { grid-template-rows: minmax(0, 1fr); align-items: stretch !important; }",
          "#miei-turni { overflow-y: auto; }",
          "#calendario-turni, #calendario-turni > div.p-5, #calendario-turni .space-y-8, #calendario-turni .space-y-8 > section[data-minimal-web-current] { display: flex !important; flex-direction: column; min-height: 0; }",
          "#calendario-turni > div.p-5, #calendario-turni .space-y-8, #calendario-turni .space-y-8 > section[data-minimal-web-current] { flex: 1 1 0; }",
          "#calendario-turni section[data-minimal-web-current] > .overflow-x-auto { flex: 1 1 0; min-height: 0; overflow-y: hidden; }",
          "#calendario-turni section[data-minimal-web-current] > .overflow-x-auto > div { height: 100%; display: flex; flex-direction: column; }",
          "#calendario-turni section[data-minimal-web-current] > .overflow-x-auto > div > .grid:not(:first-child) { flex: 0 0 calc((100% - 28px) / 6); min-height: 0; }",
          "#calendario-turni section[data-minimal-web-current] .grid > div.border { min-height: 0 !important; }",
        ].join(" "),
      },
      {
        id: "today",
        label: "Show today's date in red",
        on: true,
        css: "#calendario-turni [data-minimal-web-today] > div:first-child > span:first-child { color: rgb(220 38 38) !important; }",
        setup() {
          const sync = () => {
            const now = new Date();
            const month = now.toLocaleDateString("it-IT", { month: "long", year: "numeric" }).toLowerCase();
            const section = [...document.querySelectorAll("#calendario-turni section[aria-label]")].find((s) => s.ariaLabel.toLowerCase() === month);
            for (const cell of document.querySelectorAll("#calendario-turni .grid > div.border")) {
              const isToday = cell.closest("section") === section && cell.querySelector(":scope > div:first-child > span:first-child")?.textContent.trim() === String(now.getDate());
              if (cell.hasAttribute("data-minimal-web-today") !== isToday) cell.toggleAttribute("data-minimal-web-today", isToday);
            }
          };
          onPageChange(sync);
        },
      },
      // Each shift is a label ("Diurno 09:00–18:00") above a name chip with a coloured left border.
      // The label becomes a bold "Giorno" or "Notte"; names are thin; only "Sei di turno" is bold and blue.
      {
        id: "plainShifts",
        label: 'Show shifts as "Giorno" or "Notte" and plain names',
        on: true,
        css: [
          "#calendario-turni [data-minimal-web-shift] { font-size: 0 !important; }",
          '#calendario-turni [data-minimal-web-shift]::before { font-size: 11px; font-weight: 600; color: var(--color-slate-800); }',
          '#calendario-turni [data-minimal-web-shift="day"]::before { content: "Giorno"; }',
          '#calendario-turni [data-minimal-web-shift="night"]::before { content: "Notte"; }',
          "#calendario-turni div[title].border-l-4 { border-left-width: 0 !important; box-shadow: none !important; background: transparent !important; padding: 0 !important; font-weight: 400 !important; color: var(--color-slate-600) !important; }",
          '#calendario-turni div[title="Sei di turno"] { background: transparent !important; padding: 0 !important; font-weight: 700 !important; color: rgb(29 78 216) !important; }',
          // The whole day square of a shift of mine gets Tailwind's blue-100 (blue-50 was too close to the neutral-100 page).
          '#calendario-turni .overflow-x-auto .grid > div.border:has(div[title="Sei di turno"]) { background: oklch(93.2% 0.032 255.585) !important; }',
        ].join(" "),
        setup() {
          const sync = () => {
            for (const label of document.querySelectorAll("#calendario-turni .grid > div.border > .mt-1 > div:first-child")) {
              const text = label.textContent.trim().toLowerCase();
              const shift = text.startsWith("diurno") ? "day" : text.startsWith("notte") ? "night" : null;
              if (shift && label.dataset.minimalWebShift !== shift) label.dataset.minimalWebShift = shift;
            }
          };
          onPageChange(sync);
        },
      },
    ],
  },
};

// A Lucide icon (lucide.dev, ISC licence) as a CSS url(), for mask-image: the element's background colour paints it.
function lucide(name) {
  const icons = {
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    "clipboard-list": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    "key-round": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="black"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "log-out": '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Runs fn now and after each change to the page, for pages that render with a script (React).
// The rules' scripts only set attributes, so they do not start a loop.
function onPageChange(fn) {
  fn();
  new MutationObserver(fn).observe(document.documentElement, { childList: true, subtree: true });
}
