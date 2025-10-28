"use client"

import React from 'react'
import { BaseChart } from './base-chart'

interface AreaChartProps {
  data: {
    xAxis: string[]
    series: {
      name: string
      data: number[]
      type?: string
    }[]
  }
  title?: string
  style?: React.CSSProperties
  className?: string
}

export function AreaChart({ data, title, style, className }: AreaChartProps) {
  const option = {
    title: {
      text: title,
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        label: {
          backgroundColor: '#6a7985'
        }
      }
    },
    legend: {
      data: data.series.map(s => s.name),
      top: '30px'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.xAxis
    },
    yAxis: {
      type: 'value'
    },
    series: data.series.map(series => ({
      ...series,
      type: series.type || 'line',
      areaStyle: {},
      smooth: true,
      symbol: 'none'
    }))
  }

  return (
    <BaseChart
      option={option}
      style={style}
      className={className}
    />
  )
}