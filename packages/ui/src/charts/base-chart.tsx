"use client"

import React from 'react'
import ReactECharts from 'echarts-for-react'

interface BaseChartProps {
  option: any
  style?: React.CSSProperties
  className?: string
  theme?: string | object
  notMerge?: boolean
  lazyUpdate?: boolean
  loading?: boolean
  loadingOption?: any
  showLoading?: boolean
  onChartReady?: (echartsInstance: any) => void
  onEvents?: Record<string, Function>
  opts?: {
    devicePixelRatio?: number
    renderer?: 'canvas' | 'svg'
    width?: number | string
    height?: number | string
  }
}

export function BaseChart({
  option,
  style = { height: '400px', width: '100%' },
  className,
  theme,
  notMerge,
  lazyUpdate,
  loading,
  loadingOption,
  showLoading,
  onChartReady,
  onEvents,
  opts
}: BaseChartProps) {
  const ChartComponent = ReactECharts as any
  return (
    <ChartComponent
      option={option}
      style={style}
      className={className}
      theme={theme}
      notMerge={notMerge}
      lazyUpdate={lazyUpdate}
      loading={loading}
      loadingOption={loadingOption}
      showLoading={showLoading}
      onChartReady={onChartReady}
      onEvents={onEvents}
      opts={opts}
    />
  )
}