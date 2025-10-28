"use client"

import React from 'react'
import { BaseChart } from './base-chart'

interface PieChartProps {
  data: {
    name: string
    value: number
  }[]
  title?: string
  style?: React.CSSProperties
  className?: string
}

export function PieChart({ data, title, style, className }: PieChartProps) {
  const option = {
    title: {
      text: title,
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: 'Data',
        type: 'pie',
        radius: '50%',
        data: data,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }

  return (
    <BaseChart
      option={option}
      style={style}
      className={className}
    />
  )
}