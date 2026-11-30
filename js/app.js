let current = 0;
let answers = {};

const optionIcons = {

    "ShippyPro":"🚚",
    "Qapla":"🚚",
    "Sendcloud":"🚚",
    "SpedisciOnline":"🚚",
    "iSendu":"🚚",
    "Smarty":"🚚",
	"Gsped":"🚚",
    "Poleepo":"🚚",

    "Altro Aggregatore":"🚚",

    "Gestionale Proprietario":"⚙️",

    "Nessuna delle precedenti":"❓",

    "WooCommerce":"🛒",
    "Shopify":"🛍️",
    "Magento":"🏬",
    "Prestashop":"🛍️",

    "eBay":"🏪",
    "Amazon":"📦",

    "Altro CMS":"⚙️",
    "Altro Marketplace":"🌐"

};

/* =========================
   RETURN MY PARCEL
========================= */

function toggleReturns() {

    const container =
        document.getElementById("returnsContainer");

    const checked =
        document.getElementById("resiCheck").checked;

    const resiStatus =
        document.getElementById("resiStatus");

    if (resiStatus) {
        resiStatus.textContent =
            checked ? "Sì" : "No";
    }

    if (!checked) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = `
        <div class="prod">

            <h3>Return My Parcel</h3>

            <p>
                ${products["Return My Parcel"].desc}
            </p>

            ${createList(
                products["Return My Parcel"].features
            )}

        </div>
    `;
}


/* =========================
   DOMANDE
========================= */

function loadQuestion(){

    document.getElementById("step").innerText =
        `Step ${current + 1} di ${questions.length}`;

    document.getElementById("bar").style.width =
        ((current / questions.length) * 100) + "%";

    document.getElementById("q").innerText =
        questions[current].title;

    if(current > 0){

        document.getElementById("navigation").innerHTML =

            `<button
                class="back-btn"
                onclick="goBack()">

                ← Indietro

            </button>`;

    }
    else{

        document.getElementById("navigation").innerHTML = "";
    }

    const options =
        questions[current].options;

    document.getElementById("answers").innerHTML =

       options.map(opt => {

    const icon = optionIcons[opt] || "";

    return `

        <button
            class="option-btn"
            onclick="choose('${opt}')">

            ${icon ? `
                <div class="option-icon">
                    ${icon}
                </div>
            ` : ""}

            <div class="option-text">
                ${opt}
            </div>

        </button>

    `;

}).join("");

}

/* =========================
   RISPOSTA
========================= */

function choose(value){

    const key = questions[current].key;

    answers[key] = value;

    /* Prima domanda */

    if(current === 0){

        if(
            value === "Nessuna delle precedenti"
        ){

            current++;

            loadQuestion();

            return;
        }

        calculate();

        return;
    }

    /* Seconda domanda */

    calculate();
}

/* =========================
   INDIETRO
========================= */

function goBack(){

    if(current === 0){
        return;
    }

    current--;

    loadQuestion();
}

/* =========================
   HELPERS
========================= */

function createList(items){

    return `

        <ul>

            ${items.map(item =>

                `<li>${item}</li>`

            ).join("")}

        </ul>

    `;
}

function createLogoGrid(items){

    return `

        <div class="partner-grid">

            ${items.map(item => `

                <div class="partner-card">

                    <img
                        src="${item.logo}"
                        alt="${item.name}">

                    <span>
                        ${item.name}
                    </span>

                </div>

            `).join("")}

        </div>

    `;
}

/* =========================
   RISULTATO
========================= */

function calculate(){

    let solution = "";

    let features = [];

    let note = "";

    const scelta =
        answers.solution;

    /* AGGREGATORI */

    if(
        aggregatoriPartner.includes(scelta)
    ){

        solution = "API REST BRT";

        features =
            apiAggregatore;

        note =
            "Per verificare la disponibilità di servizi aggiuntivi è necessario contattare il supporto dell’aggregatore utilizzato.";
    }

    /* GESTIONALE */

    else if(
        scelta === "Gestionale Proprietario"
    ){

        solution = "API REST BRT";

        features =
            apiCompleta;
    }

    /* NESSUN SOFTWARE */

    else{

        switch(answers.platform){

            case "WooCommerce":
            case "Shopify":
            case "Magento":
            case "Prestashop":
            case "eBay":

                solution = "EasySpedWeb";

                features =
                    products["EasySpedWeb"].features;

                break;

            default:

                solution = "Plug&Ship";

                features =
                    products["Plug&Ship"].features;
        }
    }
window.lastAnalysis = {
    soluzioneConsigliata: solution,
    soluzioneAttuale: answers.solution,
    piattaforma: answers.platform || "-",
    funzionalita: features,
    nota: note,
    data: new Date().toLocaleDateString("it-IT")
};
    let html = `

        <div class="grid">

            <div>

                <div class="prod">

                    <h2>${solution}</h2>

                    <p>

                        ${
                            solution === "API REST BRT"
                            ? "Integrazione tramite API BRT."
                            : products[solution].desc
                        }

                    </p>

                    ${createList(features)}

                    ${
                        solution !== "API REST BRT"
                        ?
                        `
                        <div class="addon-section">

                            <h3>
                                Servizi opzionali
                            </h3>

                            <label
                                class="checkbox-container">

                                <input
                                    type="checkbox"
                                    id="resiCheck"
                                    onchange="toggleReturns()">

                                Gestione Resi
                                (Return My Parcel)

                            </label>

                        </div>

                        <div id="returnsContainer">
                        </div>
                        `
                        :
                        ""
                    }

                    ${
                        note
                        ?
                        `
                        <div class="alert-note">

                            ${note}

                        </div>
                        `
                        :
                        ""
                    }

                </div>

            </div>

<div>
    <div class="client-toolbar">

        <button
            class="btn btn-small"
            onclick="downloadSchedaPDF()">
            📄 Salva PDF
        </button>

        <button
            class="btn btn-small"
            onclick="location.reload()">
            Nuova Analisi
        </button>

    </div>

    <h3>Scheda Cliente</h3>

<div class="form-group" style="margin-bottom:15px;">
    <label for="customerName">
        <strong>Nome Cliente</strong>
    </label>

    <input
        type="text"
        id="customerName"
        placeholder="Es. Acme Srl"
        style="
            width:100%;
            padding:10px;
            border:1px solid #ddd;
            border-radius:6px;
            margin-top:5px;
        ">
</div>

<ul>

    <li>
        <strong>Software utilizzato:</strong>
        ${answers.solution}
    </li>

    ${
        answers.platform
        ?
        `
        <li>
            <strong>Piattaforma:</strong>
            ${answers.platform}
        </li>
        `
        :
        ""
    }

    <li>
        <strong>Gestione Resi:</strong>
        <span id="resiStatus">No</span>
    </li>

</ul>

            </div>

        </div>

    `;

    /* PLUG&SHIP */

    if(solution === "Plug&Ship"){

        html += `

            <div class="partner-section">

                <h3 class="partner-title">

                    CMS Compatibili

                </h3>

                ${createLogoGrid(
                    plugShipCMS
                )}

                <h3 class="partner-title">

                    Marketplace Compatibili

                </h3>

                ${createLogoGrid(
                    plugShipMarketplace
                )}

            </div>

        `;
    }

    document.getElementById("answers")
        .style.display = "none";

    document.getElementById("navigation")
        .style.display = "none";

    document.getElementById("q")
        .style.display = "none";

    document.getElementById("step")
        .style.display = "none";

    document.getElementById("bar")
        .style.width = "100%";

    document.getElementById("res")
        .innerHTML = html;

    document.getElementById("res")
        .classList.remove("hidden");
}

async function downloadSchedaPDF() {

    const { jsPDF } = window.jspdf;

    const dati = window.lastAnalysis;

    if (!dati) {
        alert("Nessuna scheda da esportare");
        return;
    }

    const nomeCliente =
        document.getElementById("customerName")
            ?.value
            .trim();

    if (!nomeCliente) {

        alert(
            "Inserire il nome del cliente prima di salvare il PDF."
        );

        document
            .getElementById("customerName")
            ?.focus();

        return;
    }

    const gestioneResi =
        document.getElementById("resiCheck")?.checked
            ? "Sì"
            : "No";

    const pdf = new jsPDF();

    const primaryColor = [206, 17, 38];

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(22);

    pdf.setTextColor(...primaryColor);

    pdf.text(
        "Scheda Analisi Cliente",
        15,
        20
    );

    pdf.setDrawColor(...primaryColor);
    pdf.line(15, 25, 195, 25);

    pdf.setTextColor(0, 0, 0);

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    pdf.text(
        `Data analisi: ${dati.data}`,
        15,
        33
    );

    let y = 50;

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");

    pdf.text(
        "Informazioni Cliente",
        15,
        y
    );

    y += 10;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);

    pdf.text(
        `Software Utilizzato: ${dati.soluzioneAttuale}`,
        20,
        y
    );

    y += 8;

    if (dati.piattaforma !== "-") {

        pdf.text(
            `Piattaforma: ${dati.piattaforma}`,
            20,
            y
        );

        y += 8;
    }
pdf.text(
    `Gestione Resi: ${gestioneResi}`,
    20,
    y
);

y += 8;
    

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);

    pdf.text(
        "Soluzione Consigliata",
        15,
        y
    );

    y += 10;

    pdf.setFontSize(16);

    pdf.setTextColor(...primaryColor);

    pdf.text(
        dati.soluzioneConsigliata,
        20,
        y
    );

    pdf.setTextColor(0, 0, 0);

    y += 15;

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");

    pdf.text(
        "Funzionalità Disponibili",
        15,
        y
    );

    y += 10;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");

    dati.funzionalita.forEach(item => {

        if (y > 270) {
            pdf.addPage();
            y = 20;
        }

        pdf.text(
            `• ${item}`,
            20,
            y
        );

        y += 7;
    });

    if (dati.nota) {

        y += 8;

        if (y > 250) {
            pdf.addPage();
            y = 20;
        }

        pdf.setFillColor(
            255,
            248,
            220
        );

        pdf.rect(
            15,
            y - 5,
            175,
            25,
            "F"
        );

        pdf.setFont(
            "helvetica",
            "bold"
        );

        pdf.text(
            "Nota",
            20,
            y + 3
        );

        pdf.setFont(
            "helvetica",
            "normal"
        );

        const righe =
            pdf.splitTextToSize(
                dati.nota,
                160
            );

        pdf.text(
            righe,
            20,
            y + 10
        );
    }

    pdf.setFontSize(8);

    pdf.setTextColor(
        120,
        120,
        120
    );

    pdf.text(
        "Documento generato automaticamente da GNLAB",
        15,
        290
    );



let nomeFile =
    `${nomeCliente}-${dati.soluzioneConsigliata}`;

nomeFile = nomeFile.replace(
    /[\\/:*?"<>|]/g,
    ""
);

pdf.save(`${nomeFile}.pdf`);
}

/* =========================
   AVVIO
========================= */

loadQuestion();