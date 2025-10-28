"use client"

import React from 'react'
import { BaseChart } from './base-chart'

interface BarChartProps {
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

export function BarChart({ data, title, style, className }: BarChartProps) {
  const option = {
    title: {
      text: title,
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: data.series.map(s => s.name),
      top: '30px'
    },
    xAxis: {
      type: 'category',
      data: data.xAxis
    },
    yAxis: {
      type: 'value'
    },
    series: data.series.map(series => ({
      ...series,
      type: series.type || 'bar'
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