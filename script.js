async function showStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const events = await response.json();
    for (const event of events) {
      const item = document.createElement("li");
      const repository = document.createElement("a");
      repository.href = `https://github.com/${encodeURIComponent(event.name).replace("%2F", "/")}`;
      repository.textContent = event.name;

      item.append(repository, ` — starred ${event.starred}`);
      list.append(item);
    }

    status.textContent = events.length ? "" : "No starred repositories yet.";
  } catch (error) {
    status.textContent = "Could not load starred repositories. Please try again later.";
    console.error("Unable to load events.json:", error);
  }
}

showStarredRepositories();
