import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface SparkLineProps {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
}

export const SparkLine = ({ data, color = '#4DEEC8', width = 80, height = 30 }: SparkLineProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const x = d3.scaleLinear().domain([0, data.length - 1]).range([2, width - 2]);
    const y = d3.scaleLinear().domain([d3.min(data) || 0, d3.max(data) || 100]).range([height - 2, 2]);

    const line = d3.line<number>()
      .x((_, i) => x(i))
      .y((d) => y(d))
      .curve(d3.curveCatmullRom);

    const area = d3.area<number>()
      .x((_, i) => x(i))
      .y0(height)
      .y1((d) => y(d))
      .curve(d3.curveCatmullRom);

    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', `spark-${color.replace('#', '')}`)
      .attr('x1', '0').attr('y1', '0')
      .attr('x2', '0').attr('y2', '1');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', color).attr('stop-opacity', 0.3);
    gradient.append('stop').attr('offset', '100%').attr('stop-color', color).attr('stop-opacity', 0);

    svg.append('path')
      .datum(data)
      .attr('d', area)
      .attr('fill', `url(#spark-${color.replace('#', '')})`);

    const path = svg.append('path')
      .datum(data)
      .attr('d', line)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', 1.5);

    const totalLength = path.node()?.getTotalLength() || 0;
    path
      .attr('stroke-dasharray', totalLength)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(1500)
      .ease(d3.easeCubicInOut)
      .attr('stroke-dashoffset', 0);
  }, [data, color, width, height]);

  return <svg ref={svgRef} width={width} height={height} />;
};
