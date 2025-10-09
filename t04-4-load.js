// t04-4-load.js
// Step 4: Load CSV, convert data types, and do basic data checks

/* Stub: will draw the chart in T04-5 */
function createBarChart(data) {
  console.log("createBarChart received", data.length, "rows");
}

/* Load CSV, Convert Type, Quick Check */
d3.csv("data/tvBrandCount.csv", d => ({
  brand: d.brand,  // keep as string
  count: +d.count  // convert to number
}))
.then(data => {
  // Quick console inspection
  console.log(data); // full array of brand/count objects
  console.log("rows:", data.length);
  console.log("max:", d3.max(data, d => d.count));
  console.log("min:", d3.min(data, d => d.count));
  console.log("extent:", d3.extent(data, d => d.count)); // [min, max]

  // Optional: sort by count descending for readability
  data.sort((a, b) => d3.descending(a.count, b.count));

  // Hand off to next function (will draw chart later)
  createBarChart(data);
});
