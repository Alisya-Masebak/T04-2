// Sample data: Appliance energy consumption in kWh
const appliances = [
  { name: "Refrigerator", consumption: 150 },
  { name: "Washing Machine", consumption: 90 },
  { name: "Microwave", consumption: 60 },
  { name: "TV", consumption: 40 },
  { name: "Laptop", consumption: 30 }
];

// Select the content div and append a list of appliances
d3.select("#content")
  .append("ul")
  .selectAll("li")
  .data(appliances)
  .enter()
  .append("li")
  .text(d => `${d.name}: ${d.consumption} kWh`);

// Bar chart dimensions
const svgWidth = 300;
const svgHeight = 150;
const barPadding = 5;
const barWidth = svgWidth / appliances.length;

// Select the SVG element
const svg = d3.select("svg");

// Create bars for each appliance
svg.selectAll("rect")
  .data(appliances)
  .enter()
  .append("rect")
  .attr("x", (d, i) => i * barWidth)
  .attr("y", d => svgHeight - d.consumption)
  .attr("width", barWidth - barPadding)
  .attr("height", d => d.consumption)
  .attr("fill", "steelblue");

// Add labels to each bar
svg.selectAll("text")
  .data(appliances)
  .enter()
  .append("text")
  .attr("x", (d, i) => i * barWidth + (barWidth - barPadding) / 2)
  .attr("y", d => svgHeight - d.consumption - 5)
  .attr("text-anchor", "middle")
  .attr("font-size", "12px")
  .text(d => d.name);

d3.select("h1")
  .style("color", "green");

d3.select("div")
  .append("p")
  .text("Purchasing a low energy consumption TV will help with your energy bills!");

d3.select("svg")
  .append("rect");

d3.select("svg")
  .append("rect")
  .attr("x", 50)
  .attr("y", 50)
  .attr("width", 100)
  .attr("height", 30)
  .style("fill", "green");