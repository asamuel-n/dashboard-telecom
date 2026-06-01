/*
================================================

TELECOM ANALYTICS DASHBOARD

Objectif :
Analyser un jeu de données représentant
des abonnés télécom et produire
des indicateurs clés :

- Nombre d'abonnés
- Revenu total
- Consommation moyenne
- Forfait le plus populaire
- Répartition des forfaits
- Revenus par forfait
- Top 5 clients
- Consommation moyenne par forfait

Technologies :
HTML / CSS / JavaScript / Chart.js

================================================
*/




// KPI 1 : NOMBRE TOTAL D'ABONNÉS

// length renvoie le nombre d'éléments
// présents dans le tableau clients.


const totalClients = clients.length;

document.getElementById("totalClients").textContent =
totalClients;



// KPI 2 : REVENU TOTAL

//
// Parcourt tous les clients
// et additionne leurs revenus.



let totalRevenue = 0;

// Pour chaque client,
// ajouter son revenu au total

clients.forEach(client => {
    totalRevenue += client.revenu;
});

document.getElementById("totalRevenue").textContent =
totalRevenue.toLocaleString() + " FCFA";


// KPI 3 : CONSOMMATION MOYENNE

//
// On additionne toutes les consommations,
// puis on divise par le nombre de clients.



let totalConsumption = 0;

clients.forEach(client => {
    totalConsumption += client.consommation;
});

const averageConsumption =
(totalConsumption / totalClients).toFixed(1);

document.getElementById("averageConsumption").textContent =
averageConsumption + " Go";



// KPI 4 : FORFAIT LE PLUS POPULAIRE


// Compte combien de clients
// possèdent chaque forfait.


const plans = {};

clients.forEach(client => {

    const plan = client.forfait;

    // Si le forfait existe déjà,
// on incrémente son compteur

    if (plans[plan]) {
        plans[plan]++;
    } else {
        plans[plan] = 1;
    }

});

let mostPopularPlan = "";
let maxCount = 0;

for (let plan in plans) {

    if (plans[plan] > maxCount) {

        maxCount = plans[plan];
        mostPopularPlan = plan;

    }

}

document.getElementById("popularPlan").textContent =
mostPopularPlan;


// DONNÉES DU GRAPHIQUE


// GRAPHIQUE 1
// RÉPARTITION DES FORFAITS

//
// Object.keys() récupère les noms
// des forfaits.
//
// Object.values() récupère
// le nombre de clients par forfait.



const planLabels = Object.keys(plans);

const planValues = Object.values(plans);


// GRAPHIQUE CHART.JS


const ctx = document
.getElementById("planChart")
.getContext("2d");

new Chart(ctx, {

    type: "pie",

    data: {

        labels: planLabels,

        datasets: [{

            data: planValues,

            backgroundColor: [
                "#2563eb",
                "#38bdf8",
                "#60a5fa"
            ],

            borderWidth: 1

        }]
    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                position: "bottom"

            }

        }

    }

});



// GRAPHIQUE 2
// REVENUS PAR FORFAIT

//
// Agrégation des revenus
// pour chaque type de forfait.



const revenueByPlan = {};

clients.forEach(client => {

    const plan = client.forfait;

    if(revenueByPlan[plan]){
        revenueByPlan[plan] += client.revenu;
    } else {
        revenueByPlan[plan] = client.revenu;
    }

});

const revenueCtx =
document.getElementById("revenueChart");

new Chart(revenueCtx, {

    type: "bar",

    data: {

        labels: Object.keys(revenueByPlan),

        datasets: [{

            label: "Revenus (FCFA)",

            data: Object.values(revenueByPlan)

        }]
    },

    options: {

        responsive: true,

        scales: {

            y: {
                beginAtZero: true
            }

        }

    }

});



// TOP 5 CLIENTS

// sort() trie les clients
// par revenu décroissant.
//
// slice(0,5) conserve
// uniquement les 5 premiers.



const topClients = [...clients]
.sort((a,b) => b.revenu - a.revenu)
.slice(0,5);

const tableBody =
document.getElementById("topClientsBody");

topClients.forEach(client => {

    tableBody.innerHTML += `
        <tr>
            <td>${client.nom}</td>
            <td>${client.forfait}</td>
            <td>${client.revenu.toLocaleString()} FCFA</td>
        </tr>
    `;

});



// GRAPHIQUE 3
// CONSOMMATION MOYENNE PAR FORFAIT


// Étape 1 : calculer la somme
// des consommations par forfait.
//
// Étape 2 : compter le nombre
// de clients par forfait.
//
// Étape 3 : calculer la moyenne.



const consumptionByPlan = {};
const clientsByPlan = {};

clients.forEach(client => {

    const plan = client.forfait;

    if(consumptionByPlan[plan]){

        consumptionByPlan[plan] += client.consommation;
        clientsByPlan[plan]++;

    } else {

        consumptionByPlan[plan] = client.consommation;
        clientsByPlan[plan] = 1;

    }

});

const averageConsumptionByPlan = {};
// Calcul de la moyenne
// pour chaque forfait

for(let plan in consumptionByPlan){

    averageConsumptionByPlan[plan] =
    (
        consumptionByPlan[plan] /
        clientsByPlan[plan]
    ).toFixed(1);

}

const consumptionCtx =
document.getElementById("consumptionChart");

new Chart(consumptionCtx, {

    type: "bar",

    data: {

        labels:
        Object.keys(averageConsumptionByPlan),

        datasets: [{

            label: "Consommation moyenne (Go)",

            data:
            Object.values(averageConsumptionByPlan)

        }]

    },

    options: {

        responsive: true,

        scales: {

            y: {
                beginAtZero: true
            }

        }

    }

});