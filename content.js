const host = location.hostname;
const entry = Object.entries(SITES).find(([, site]) =>
  site.hosts.some((h) => host === h || host.endsWith(`.${h}`))
);

if (entry) {
  const [key, site] = entry;
  const style = document.createElement("style");
  document.documentElement.append(style);

  let current = {};
  const isOn = (rule) => current[rule.id] ?? rule.on;

  // One CSS block per rule, so a bad selector breaks only its own rule.
  const apply = (settings = {}) => {
    current = settings;
    style.textContent = site.rules
      .filter(isOn)
      .map((rule) => rule.css ?? `${rule.selector} { display: none !important; }`)
      .join("\n");
  };

  apply();
  // A rule that needs a script has `setup`. It runs once and checks isOn() before it acts.
  for (const rule of site.rules) rule.setup?.(() => isOn(rule));
  chrome.storage.sync.get(key).then((saved) => apply(saved[key]));
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && changes[key]) apply(changes[key].newValue);
  });
}
