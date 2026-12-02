function setup() {
  const allEpisodes = getAllEpisodes();
  makePageForEpisodes(allEpisodes);
}

function makePageForEpisodes(episodeList) {
  const rootElem = document.getElementById("root");

  const episodesContainer = document.createElement("div");
  episodesContainer.classList.add("episodes-container");

  episodeList.forEach((episode) => {
    const episodeCard = document.createElement("div");
    episodeCard.classList.add("episode-card");

    const season = String(episode.season).padStart(2, "0");
    const episodeNumber = String(episode.number).padStart(2, "0");
    const episodeCode = `S${season}E${episodeNumber}`;

    const image = episode.image?.medium;

    episodeCard.innerHTML = `
      <h2>${episode.name} - ${episodeCode}</h2>
      ${image ? `<img src="${image}" alt="${episode.name}">` : ""}
      <p>${episode.summary || "No summary available."}</p>
    `;

    episodesContainer.appendChild(episodeCard);
  });
  rootElem.appendChild(episodesContainer);

  const attribution = document.createElement("p");

  attribution.innerHTML = `
    Data originally provided by
    <a href="https://www.tvmaze.com/" target="_blank">
      TVMaze.com
    </a>
  `;

  rootElem.appendChild(attribution);
}

window.onload = setup;
