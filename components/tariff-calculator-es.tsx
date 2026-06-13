"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { tariffData } from "./tariff-data-service"

const TariffMapES: React.FC = () => {
  const plotRef = useRef<HTMLDivElement>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (!isMounted || !plotRef.current) return

    let isCancelled = false
    let plotlyInstance: typeof import("plotly.js-dist-min") | null = null

    const customColorscale: [number, string][] = [
      [0, "#90A959"], // Verde (bajo)
      [0.5, "#F4BF75"], // Amarillo (medio)
      [1, "#D95B43"], // Rojo (alto)
    ]

    const renderPlot = async () => {
      const Plotly = (await import("plotly.js-dist-min")).default
      if (isCancelled || !plotRef.current) return
      plotlyInstance = Plotly as unknown as typeof import("plotly.js-dist-min")

      const data = [
        {
          type: "choropleth",
          locations: tariffData.map((d) => d.cty_iso),
          z: tariffData.map((d) => d.difference),
          zmin: 0,
          zmax: 0.3,
          text: tariffData.map(
            (d) =>
              `${d.countryName}<br>Antes: ${d.tariffBeforeTrump.toFixed(4)}<br>Después: ${d.tariffAfterTrump.toFixed(4)}<br>Dif: ${d.difference.toFixed(4)}`,
          ),
          hoverinfo: "text",
          colorscale: customColorscale,
          colorbar: {
            title: "Dif. Arancelaria",
            thickness: isMobile ? 30 : 10,
            len: 0.8,
            y: 0.5,
            yanchor: "middle",
            titleside: "right",
            outlinewidth: 0,
            tickformat: ".1f",
            dtick: 0.1,
            titlefont: { size: isMobile ? 18 : 12 },
            tickfont: { size: isMobile ? 16 : 10 },
          },
          marker: {
            line: {
              color: "#fff",
              width: 0.5,
            },
          },
        },
      ]

      const layout = {
        geo: {
          showframe: false,
          showcoastlines: true,
          projection: {
            type: "mercator",
            scale: 3,
          },
          domain: {
            x: isMobile ? [0, 0.99] : [0, 0.85],
            y: [0, 1],
          },
          center: {
            lon: 0,
            lat: 20,
          },
        },
        autosize: true,
        height: isMobile ? 400 : 650,
        paper_bgcolor: "#f9f4ef",
        plot_bgcolor: "#f9f4ef",
        margin: { l: 0, r: 0, t: 10, b: 0 },
      }

      const config = {
        displayModeBar: false,
        responsive: true,
      }

      // @ts-expect-error - plotly types are loose
      await Plotly.react(plotRef.current, data, layout, config)
    }

    renderPlot()

    const handleResize = () => {
      if (plotlyInstance && plotRef.current) {
        // @ts-expect-error - plotly types are loose
        plotlyInstance.Plots.resize(plotRef.current)
      }
    }
    window.addEventListener("resize", handleResize)

    return () => {
      isCancelled = true
      window.removeEventListener("resize", handleResize)
      if (plotlyInstance && plotRef.current) {
        // @ts-expect-error - plotly types are loose
        plotlyInstance.purge(plotRef.current)
      }
    }
  }, [isMounted, isMobile])

  if (!isMounted) {
    return <div className="h-[450px] w-full flex items-center justify-center">Cargando visualización...</div>
  }

  return (
    <div className="w-full overflow-hidden bg-[#f9f4ef] p-2">
      <h2 className="text-center text-lg font-bold mb-2 text-gray-800">
        Diferencia Arancelaria Después del 10 de Abril de 2025
      </h2>
      <div className="w-full overflow-hidden" style={{ maxHeight: isMobile ? "700px" : "500px" }}>
        <div ref={plotRef} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  )
}

export default TariffMapES
