import Chart from "chart.js/auto"

const commits = [
  ["7 oct", 4], ["8 oct", 1], ["14 oct", 2], ["27 oct", 1], ["28 oct", 1],
  ["29 oct", 5], ["5 nov", 2], ["8 nov", 2], ["12 nov", 3], ["14 nov", 4],
  ["18 nov", 1], ["19 nov", 10], ["22 nov", 2], ["24 nov", 2], ["25 nov", 2],
  ["26 nov", 4], ["1 déc", 1], ["2 déc", 5], ["4 déc", 2], ["9 déc", 2],
  ["10 déc", 2],
]

const canvas = document.querySelector("#graphique-bulles")

if (canvas) {
  new Chart(canvas, {
    type: "bubble",
    data: {
      labels: commits.map(([date]) => date),
      datasets: [{
        label: "Commits par jour",
        data: commits.map(([date, total]) => ({ x: date, y: total, r: 4 + total * 2 })),
        backgroundColor: "#D22B2B",
      }],
    },
    options: {
      plugins: {
        tooltip: {
          callbacks: {
            label: (item) => `${item.raw.x} : ${item.raw.y} commit(s)`,
          },
        },
      },
      scales: {
        x: { type: "category", title: { display: true, text: "Date" } },
        y: { min: 0, max: 12, title: { display: true, text: "Nombre de commits" } },
      },
    },
  })
}