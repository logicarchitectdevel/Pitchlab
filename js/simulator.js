const comparisonForm = document.querySelector("#comparisonForm");
const formationSelectA = document.querySelector("#formationA");
const formationSelectB = document.querySelector("#formationB");
const comparisonStatus = document.querySelector("#comparisonStatus");
const comparisonResults = document.querySelector("#comparisonResults");
const comparisonTitle = document.querySelector("#comparisonTitle");
const comparisonProfiles = document.querySelector("#comparisonProfiles");
const comparisonSummary = document.querySelector("#comparisonSummary");

const simulatorMetrics = [
    { key: "width", label: "Width" },
    { key: "pressing", label: "Pressing" },
    { key: "control", label: "Central control" },
    { key: "depth", label: "Attacking depth" }
];

function createSimulatorElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

function getSelectedProfile(select) {
    const option = select.selectedOptions[0];
    if (!option || !option.value) {
        return null;
    }

    const metrics = simulatorMetrics.map((metric) => ({
        ...metric,
        value: Number(option.dataset[metric.key])
    }));

    if (metrics.some((metric) => !Number.isFinite(metric.value))) {
        return null;
    }

    return {
        name: option.textContent,
        metrics
    };
}

function createProfileCard(profile) {
    const column = document.createElement("div");
    column.className = "col-md-6";

    const card = document.createElement("article");
    card.className = "simulator-profile";
    card.append(createSimulatorElement("h3", "", profile.name));

    profile.metrics.forEach((metric) => {
        const row = document.createElement("div");
        row.className = "simulator-metric";
        row.append(createSimulatorElement("span", "", metric.label));

        const track = document.createElement("div");
        track.className = "simulator-metric-track";
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", metric.label);
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(metric.value));

        const bar = document.createElement("span");
        bar.style.width = `${metric.value}%`;
        track.append(bar);
        row.append(track, createSimulatorElement("strong", "", String(metric.value)));
        card.append(row);
    });

    column.append(card);
    return column;
}

function createComparisonSummary(profileA, profileB) {
    const summary = document.createElement("section");
    summary.className = "simulator-summary";
    summary.append(createSimulatorElement("h3", "", "WHAT THE PROFILES SUGGEST"));

    const list = document.createElement("ul");
    profileA.metrics.forEach((metricA, index) => {
        const metricB = profileB.metrics[index];
        const difference = metricA.value - metricB.value;
        let text;

        if (Math.abs(difference) < 8) {
            text = `The two systems have a similar ${metricA.label.toLowerCase()} profile.`;
        } else {
            const strongerProfile = difference > 0 ? profileA : profileB;
            const strongerValue = difference > 0 ? metricA.value : metricB.value;
            text = `${strongerProfile.name} has the higher ${metricA.label.toLowerCase()} indicator (${strongerValue}).`;
        }

        list.append(createSimulatorElement("li", "", text));
    });
    summary.append(list);

    return summary;
}

comparisonForm.addEventListener("submit", (event) => {
    event.preventDefault();
    comparisonStatus.textContent = "";

    if (formationSelectA.value === formationSelectB.value) {
        comparisonResults.hidden = true;
        comparisonStatus.textContent = "Choose two different formations to compare their tactical profiles.";
        return;
    }

    const profileA = getSelectedProfile(formationSelectA);
    const profileB = getSelectedProfile(formationSelectB);

    if (!profileA || !profileB) {
        comparisonResults.hidden = true;
        comparisonStatus.textContent = "The selected formation data is incomplete. Please choose both formations again.";
        return;
    }

    comparisonTitle.textContent = `${profileA.name} VS ${profileB.name}`;
    comparisonProfiles.replaceChildren(createProfileCard(profileA), createProfileCard(profileB));
    comparisonSummary.replaceChildren(createComparisonSummary(profileA, profileB));
    comparisonResults.hidden = false;
});
