// SIDEBAR ACTIVE

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

item.addEventListener("click", () => {

menuItems.forEach(i => i.classList.remove("active"));

item.classList.add("active");

});

});
const ctx1 = document.getElementById("salesChart");

new Chart(ctx1, {
  type: "bar",
  data: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [{
      data: [50000,50000,50000,50000,50000,50000,50000,50000,50000,50000,50000,125000],
      backgroundColor: "#12479b", // dark blue bars
      borderRadius: 8, // rounded bars
      barThickness: 30
    }]
  },
  options: {
    plugins: {
      legend: { display: false },
      tooltip: {
        displayColors: false, // REMOVE the color box
        yAlign: 'bottom',     // tooltip above the bar
        backgroundColor: '#12479b', // tooltip background
        bodyColor: '#fff',    // tooltip text color
        caretPadding: 2,      // gap from bar
        padding: 6,           // tooltip padding
        titleFont: { size: 0 }, // removes title completely
        bodyFont: { size: 14 }, // size of amount text
        callbacks: {
          title: function() { return ''; }, // no title
          label: function(context) {
            let value = context.dataset.data[context.dataIndex];
            // convert to K format
            if(value >= 1000){
              value = (value / 1000) + "K";
            }
            return value; // ONLY display value
          }
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 150000,
        ticks: {
          stepSize: 25000,
          callback: function(value){ return value/1000 + "K"; }
        },
        grid: { color: "#eee" }
      },
      x: { grid: { display: false } }
    }
  }
});
const ctx2 = document.getElementById("orderChart");

new Chart(ctx2, {
    type: "pie",
    data: {
        labels: ["Pending", "Completed", "In Progress", "Out for Delivery"],
        datasets: [{
            data: [65, 35, 10, 25],
            backgroundColor: ["#ff9800", "#4caf50", "#03a9f4", "#ffc107"],
            borderWidth: 0
        }]
    },
    options: {
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
            datalabels: {
                color: '#fff',
                font: { weight: 'bold', size: 12 },
                formatter: function(value) {
                    return value + '%';
                }
            }
        },
        maintainAspectRatio: true // keeps pie circular
    },
    plugins: [ChartDataLabels]
});
// Redirect to profile page when profile icon is clicked
document.getElementById("profileIcon").addEventListener("click", () => {
  window.location.href = "profile.html"; // make sure profile.html exists
});