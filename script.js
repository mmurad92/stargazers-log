async function showStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const events = await response.json();
    if (
      !Array.isArray(events) ||
      !events.every(
        (event) =>
          event &&
          typeof event.name === "string" &&
          /^[^/]+\/[^/]+$/.test(event.name) &&
          typeof event.starred === "string" &&
          event.starred.trim() !== ""
      )
    ) {
      throw new Error("Invalid starred repository data");
    }

    const items = document.createDocumentFragment();
    for (const event of events) {
      const item = document.createElement("li");
      const [owner, repositoryName] = event.name.split("/");
      const link = document.createElement("a");
      link.href = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repositoryName)}`;
      link.textContent = event.name;

      item.append(link, ` — starred ${event.starred}`);
      items.append(item);
    }

    list.replaceChildren(items);
    status.textContent = events.length
      ? `${events.length} starred ${events.length === 1 ? "repository" : "repositories"} loaded.`
      : "No starred repositories yet.";
  } catch (error) {
    list.replaceChildren();
    status.textContent = "Could not load starred repositories. Please try again later.";
    console.error("Unable to load events.json:", error);
  }
}

showStarredRepositories();
