const svg = d3.select(".responsive-svg-container")
    .append("svg")
      .attr("viewBox", "0 0 500 600")
      .style("border", "1px solid black");
// svg
//   .append("rect")
//     .attr("x", 10)
//     .attr("y", 10)
//     .attr("width", 414)
//     .attr("height", 16)
//     .attr("fill", "blue");
const drawBarChart = data => {
  // const barHeight = 20;
  // const barSpacing = 5;
  const xScale = d3.scaleLinear()
    .domain([0, 1200])
    .range([0, 400]);
  const yScale = d3.scaleBand()
    .domain(data.map(d => d.brand))
    .range([0, 500])
    .padding(0.1);

  // svg.selectAll("rect")
  //   .data(data)
  //   .join("rect")
  const barAndLabel = svg
    .selectAll("g")
    .data(data)
    .join("g")
    .attr("transform", d => `translate(0, ${yScale(d.brand)})`);
  barAndLabel
    .append("rect")
    .data(data)
    .attr("x", 100)
    .attr("y", 0)
    .attr("width", d => xScale(d.count))
    .attr("height", yScale.bandwidth())
    .attr("fill", "blue");
  barAndLabel
    .append("text")
    .text(d => d.brand)
    .attr("x", 90)
    .attr("y", 12)
    .attr("text-anchor", "end")
    .style("font-size", "10px");
  barAndLabel
    .append("text")
    .text(d => d.count)
    .attr("x", d => 102 + xScale(d.count) + 0)
    .attr("y", 12)
    .style("font-size", "10px");

};

d3.csv("./assets/data/2026_tv_data.csv", d => {
  return {
    brand: d.brand,
    count: +d.count
  };

}).then(data => {
  data.sort((a, b) => b.count - a.count);
  console.log(data);
  console.log(data.length);
  console.log(d3.max(data, d => d.count));
  console.log(d3.min(data, d => d.count));
  console.log(d3.extent(data, d => d.count));
  drawBarChart(data);
});

