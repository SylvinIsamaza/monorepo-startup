"use client"

import React from 'react'
import { BaseChart } from './base-chart'

interface LineChartProps {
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

export function LineChart({ data, title, style, className }: LineChartProps) {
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
      type: series.type || 'line',
      smooth: true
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