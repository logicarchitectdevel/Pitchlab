const formationData = {
    "433": {
        name: "4-3-3",
        description: "A front three stretches the opposition while a midfield trio balances progression, pressing and defensive cover.",
        strengths: [
            "Natural width and several routes to create chances.",
            "The front line can press high and counter-press quickly."
        ],
        weaknesses: [
            "Space can open behind advanced wingers.",
            "A lone holding midfielder can be overloaded."
        ],
        attributes: [
            { name: "Width", value: 92 },
            { name: "Pressing", value: 84 },
            { name: "Central control", value: 68 },
            { name: "Attacking depth", value: 88 }
        ],
        players: [
            { position: "LW", number: 11, x: 15, y: 21 },
            { position: "ST", number: 9, x: 50, y: 17 },
            { position: "RW", number: 7, x: 85, y: 21 },
            { position: "LCM", number: 8, x: 31, y: 43 },
            { position: "DM", number: 6, x: 50, y: 48 },
            { position: "RCM", number: 10, x: 69, y: 43 },
            { position: "LB", number: 3, x: 12, y: 69 },
            { position: "LCB", number: 4, x: 38, y: 70 },
            { position: "RCB", number: 5, x: 62, y: 70 },
            { position: "RB", number: 2, x: 88, y: 69 },
            { position: "GK", number: 1, x: 50, y: 91, goalkeeper: true }
        ]
    },
    "4231": {
        name: "4-2-3-1",
        description: "Two defensive midfielders shield the back four, freeing an attacking trio to connect play and support a lone striker.",
        strengths: [
            "Two screening midfielders add central defensive cover.",
            "The attacking midfield line offers varied passing options."
        ],
        weaknesses: [
            "The striker can become isolated if support stays deep.",
            "Wide spaces may open when the full-backs advance."
        ],
        attributes: [
            { name: "Width", value: 78 },
            { name: "Pressing", value: 74 },
            { name: "Central control", value: 90 },
            { name: "Attacking depth", value: 76 }
        ],
        players: [
            { position: "ST", number: 9, x: 50, y: 17 },
            { position: "LW", number: 11, x: 15, y: 33 },
            { position: "CAM", number: 10, x: 50, y: 31 },
            { position: "RW", number: 7, x: 85, y: 33 },
            { position: "LDM", number: 6, x: 40, y: 48 },
            { position: "RDM", number: 8, x: 60, y: 48 },
            { position: "LB", number: 3, x: 12, y: 70 },
            { position: "LCB", number: 4, x: 38, y: 72 },
            { position: "RCB", number: 5, x: 62, y: 72 },
            { position: "RB", number: 2, x: 88, y: 70 },
            { position: "GK", number: 1, x: 50, y: 91, goalkeeper: true }
        ]
    },
    "352": {
        name: "3-5-2",
        description: "Three centre-backs form the defensive base, with wing-backs providing width and a central trio contesting midfield.",
        strengths: [
            "Three central midfielders can create a numerical advantage.",
            "Two forwards stay available for combinations and counters."
        ],
        weaknesses: [
            "Wing-backs have significant ground to cover.",
            "The wide channels are exposed when wing-backs advance."
        ],
        attributes: [
            { name: "Width", value: 86 },
            { name: "Pressing", value: 72 },
            { name: "Central control", value: 88 },
            { name: "Attacking depth", value: 82 }
        ],
        players: [
            { position: "ST", number: 9, x: 38, y: 18 },
            { position: "ST", number: 11, x: 62, y: 18 },
            { position: "LWB", number: 7, x: 12, y: 48 },
            { position: "LCM", number: 8, x: 31, y: 45 },
            { position: "DM", number: 6, x: 50, y: 50 },
            { position: "RCM", number: 10, x: 69, y: 45 },
            { position: "RWB", number: 2, x: 88, y: 48 },
            { position: "LCB", number: 5, x: 28, y: 72 },
            { position: "CB", number: 4, x: 50, y: 74 },
            { position: "RCB", number: 3, x: 72, y: 72 },
            { position: "GK", number: 1, x: 50, y: 91, goalkeeper: true }
        ]
    },
    "442": {
        name: "4-4-2",
        description: "Two banks of four provide a compact defensive shape, while a pair of forwards can combine and attack space together.",
        strengths: [
            "Clear defensive roles and a compact team shape.",
            "Two forwards offer direct passing and crossing targets."
        ],
        weaknesses: [
            "The central midfield pair can be outnumbered.",
            "Space between midfield and attack can limit link play."
        ],
        attributes: [
            { name: "Width", value: 82 },
            { name: "Pressing", value: 64 },
            { name: "Central control", value: 62 },
            { name: "Attacking depth", value: 84 }
        ],
        players: [
            { position: "ST", number: 9, x: 39, y: 18 },
            { position: "ST", number: 10, x: 61, y: 18 },
            { position: "LM", number: 11, x: 12, y: 43 },
            { position: "LCM", number: 8, x: 38, y: 46 },
            { position: "RCM", number: 6, x: 62, y: 46 },
            { position: "RM", number: 7, x: 88, y: 43 },
            { position: "LB", number: 3, x: 12, y: 70 },
            { position: "LCB", number: 4, x: 38, y: 72 },
            { position: "RCB", number: 5, x: 62, y: 72 },
            { position: "RB", number: 2, x: 88, y: 70 },
            { position: "GK", number: 1, x: 50, y: 91, goalkeeper: true }
        ]
    }
};

const formationModal = document.querySelector("#formationModal");
const formationModalTitle = document.querySelector("#formationModalTitle");
const formationModalContent = document.querySelector("#formationModalContent");

function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

function createAnalysisSection(title, points) {
    const section = document.createElement("section");
    section.className = "formation-detail-section";
    section.append(createTextElement("h3", "", title));

    const list = document.createElement("ul");
    points.forEach((point) => {
        list.append(createTextElement("li", "", point));
    });
    section.append(list);

    return section;
}

function createPitch(formation) {
    const pitch = document.createElement("div");
    pitch.className = "modal-pitch";
    pitch.setAttribute("role", "img");
    pitch.setAttribute(
        "aria-label",
        `${formation.name} tactical pitch, with the team attacking upward and the goalkeeper defending the lower goal.`
    );

    [
        "pitch-halfway-line",
        "pitch-center-circle",
        "pitch-center-spot",
        "pitch-penalty-area pitch-penalty-area-top",
        "pitch-penalty-area pitch-penalty-area-bottom",
        "pitch-goal-area pitch-goal-area-top",
        "pitch-goal-area pitch-goal-area-bottom",
        "pitch-penalty-spot pitch-penalty-spot-top",
        "pitch-penalty-spot pitch-penalty-spot-bottom",
        "pitch-goal pitch-goal-top",
        "pitch-goal pitch-goal-bottom"
    ].forEach((classNames) => {
        const marking = document.createElement("span");
        marking.className = classNames;
        marking.setAttribute("aria-hidden", "true");
        pitch.append(marking);
    });

    formation.players.forEach((player) => {
        const marker = document.createElement("span");
        marker.className = player.goalkeeper ? "pitch-player pitch-player-goalkeeper" : "pitch-player";
        marker.style.setProperty("--player-x", `${player.x}%`);
        marker.style.setProperty("--player-y", `${player.y}%`);
        marker.setAttribute("aria-hidden", "true");
        marker.append(
            createTextElement("span", "pitch-player-number", String(player.number)),
            createTextElement("span", "pitch-player-position", player.position)
        );
        pitch.append(marker);
    });

    return pitch;
}

function createAttributeList(attributes) {
    const section = document.createElement("section");
    section.className = "formation-attribute-list";
    section.append(createTextElement("h3", "", "TACTICAL ATTRIBUTES"));

    attributes.forEach((attribute) => {
        const row = document.createElement("div");
        row.className = "formation-attribute";
        row.append(createTextElement("span", "", attribute.name));

        const track = document.createElement("div");
        track.className = "formation-attribute-track";
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", attribute.name);
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(attribute.value));

        const value = document.createElement("span");
        value.style.width = `${attribute.value}%`;
        track.append(value);
        row.append(track, createTextElement("strong", "", String(attribute.value)));
        section.append(row);
    });

    return section;
}

function renderFormation(formation) {
    formationModalTitle.textContent = formation.name;
    formationModalContent.replaceChildren();

    const detail = document.createElement("div");
    detail.className = "formation-detail";

    const pitchColumn = document.createElement("div");
    pitchColumn.className = "tactical-pitch-wrap";
    pitchColumn.append(createPitch(formation));
    pitchColumn.append(createTextElement("p", "pitch-direction-label", "ATTACKING DIRECTION ↑"));

    const information = document.createElement("div");
    information.append(createTextElement("p", "formation-detail-description", formation.description));

    const analysis = document.createElement("div");
    analysis.className = "formation-detail-sections";
    analysis.append(
        createAnalysisSection("STRENGTHS", formation.strengths),
        createAnalysisSection("WEAKNESSES", formation.weaknesses)
    );
    information.append(analysis, createAttributeList(formation.attributes));
    detail.append(pitchColumn, information);
    formationModalContent.append(detail);
}

formationModal.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    const formationId = trigger instanceof HTMLElement ? trigger.dataset.formation : "";
    const formation = formationData[formationId];

    if (!formation) {
        console.error(`No formation data found for "${formationId}".`);
        return;
    }

    renderFormation(formation);
});
