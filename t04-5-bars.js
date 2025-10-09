// t04-5-bars.js
// Step 3: Space out the bars

const createBarChart = (data) => {
  // Create an SVG inside the container
  const svg = d3.select(".responsive-svg-container")
    .append("svg")
    .attr("viewBox", "0 0 1200 400")
    .style("border", "1px solid black");

  // Bar configuration
  const barHeight = 16;    // height of each bar
  const barSpacing = 6;    // space between bars

  // Bind data and draw rectangles
  svg
    .selectAll("rect")
    .data(data)
    .join("rect")
    .attr("class", d => `bar bar-${d.count}`)
    .attr("x", 0)  // all start at left edge
    .attr("y", (d, i) => i * (barHeight + barSpacing)) // stack vertically
    .attr("width", d => d.count)
    .attr("height", barHeight);
};
