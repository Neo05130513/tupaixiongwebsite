"use client";

import type { ECharts, EChartsCoreOption } from "echarts";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  type OperationEvent,
  operationCities,
  operationEvents,
  operationMetrics
} from "@/lib/operations";

const hub = operationCities.find((city) => city.name === "郑州")!;

function eventColor(event: OperationEvent) {
  if (event.type === "delivery" || event.type === "return") {
    return "#43f0b7";
  }
  if (
    event.type === "repair" ||
    event.type === "dispatch" ||
    event.type === "online"
  ) {
    return "#5f9dff";
  }
  return "#ffb458";
}

function getCity(name: string) {
  return operationCities.find((city) => city.name === name) || hub;
}

export function OperationsNetwork() {
  const chartElementRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ECharts | null>(null);
  const eventIndexRef = useRef(0);
  const [activeEvent, setActiveEvent] = useState(operationEvents[0]);
  const [recentEvents, setRecentEvents] = useState(operationEvents.slice(0, 3));
  const [metrics, setMetrics] = useState(operationMetrics);
  const [mapReady, setMapReady] = useState(false);

  const backgroundLines = useMemo(
    () =>
      operationCities
        .filter((city) => city.name !== "郑州")
        .map((city) => ({
          coords: [hub.coordinates, city.coordinates]
        })),
    []
  );

  useEffect(() => {
    let disposed = false;
    let observer: ResizeObserver | null = null;

    async function setupChart() {
      if (!chartElementRef.current) {
        return;
      }

      const echarts = await import("echarts");
      const response = await fetch("/data/china.json");
      if (!response.ok) {
        throw new Error("无法加载全国地图数据");
      }
      const chinaGeoJson = await response.json();
      echarts.registerMap("途派熊全国网络", chinaGeoJson);

      if (disposed || !chartElementRef.current) {
        return;
      }

      const chart = echarts.init(chartElementRef.current, undefined, {
        renderer: "canvas"
      });
      chartRef.current = chart;

      const baseOption: EChartsCoreOption = {
        animationDuration: 900,
        animationDurationUpdate: 850,
        backgroundColor: "transparent",
        tooltip: {
          trigger: "item",
          backgroundColor: "rgba(6, 18, 14, 0.94)",
          borderColor: "rgba(67, 240, 183, 0.25)",
          textStyle: { color: "#ffffff", fontSize: 12 },
          formatter: (params: { name?: string }) => {
            if (!params.name) {
              return "";
            }
            if (params.name === "郑州") {
              return "<strong>郑州</strong><br/>途派熊全国运营中心";
            }
            return "<strong>" + params.name + "</strong><br/>联合运营网络节点";
          }
        },
        geo: {
          map: "途派熊全国网络",
          roam: false,
          center: [106.5, 35.5],
          zoom: 1.16,
          aspectScale: 0.85,
          label: { show: false },
          itemStyle: {
            areaColor: "rgba(18, 59, 46, 0.9)",
            borderColor: "rgba(102, 220, 177, 0.34)",
            borderWidth: 1,
            shadowColor: "rgba(31, 217, 154, 0.18)",
            shadowBlur: 28
          },
          emphasis: {
            disabled: true
          },
          select: {
            disabled: true
          }
        },
        series: [
          {
            id: "background-lines",
            type: "lines",
            coordinateSystem: "geo",
            silent: true,
            zlevel: 1,
            effect: {
              show: false
            },
            lineStyle: {
              color: "rgba(67, 240, 183, 0.18)",
              width: 1,
              curveness: 0.22
            },
            data: backgroundLines
          },
          {
            id: "cities",
            type: "effectScatter",
            coordinateSystem: "geo",
            zlevel: 3,
            showEffectOn: "render",
            rippleEffect: {
              scale: 3,
              brushType: "stroke"
            },
            symbolSize: 7,
            itemStyle: {
              color: "#43f0b7",
              shadowBlur: 14,
              shadowColor: "rgba(67, 240, 183, 0.8)"
            },
            label: {
              show: true,
              position: "right",
              distance: 5,
              color: "rgba(255,255,255,0.62)",
              fontSize: 9,
              formatter: "{b}"
            },
            data: operationCities
              .filter((city) => city.name !== "郑州")
              .map((city) => ({
                name: city.name,
                value: [...city.coordinates, 1]
              }))
          },
          {
            id: "hub",
            type: "effectScatter",
            coordinateSystem: "geo",
            zlevel: 5,
            showEffectOn: "render",
            rippleEffect: {
              period: 3.4,
              scale: 5,
              brushType: "stroke"
            },
            symbolSize: 17,
            itemStyle: {
              color: "#43f0b7",
              borderColor: "#ffffff",
              borderWidth: 2,
              shadowBlur: 28,
              shadowColor: "#43f0b7"
            },
            label: {
              show: true,
              position: "bottom",
              distance: 9,
              color: "#ffffff",
              fontSize: 11,
              fontWeight: 700,
              formatter: "郑州 · 全国运营中心"
            },
            data: [
              {
                name: "郑州",
                value: [...hub.coordinates, 10]
              }
            ]
          },
          {
            id: "active-line",
            type: "lines",
            coordinateSystem: "geo",
            zlevel: 4,
            effect: {
              show: true,
              period: 2.2,
              trailLength: 0.4,
              symbol: "circle",
              symbolSize: 4,
              color: "#ffb458"
            },
            lineStyle: {
              color: "#ffb458",
              width: 1.8,
              opacity: 0.82,
              curveness: 0.24
            },
            data: []
          },
          {
            id: "active-city",
            type: "effectScatter",
            coordinateSystem: "geo",
            zlevel: 6,
            showEffectOn: "render",
            rippleEffect: {
              period: 1.6,
              scale: 6,
              brushType: "stroke"
            },
            symbolSize: 14,
            itemStyle: {
              color: "#ffb458",
              shadowBlur: 28,
              shadowColor: "#ffb458"
            },
            label: {
              show: true,
              position: "top",
              distance: 9,
              color: "#ffffff",
              fontSize: 11,
              fontWeight: 700
            },
            data: []
          }
        ]
      };

      chart.setOption(baseOption);
      setMapReady(true);
      observer = new ResizeObserver(() => chart.resize());
      observer.observe(chartElementRef.current);
    }

    setupChart().catch(() => {
      setMapReady(false);
    });

    return () => {
      disposed = true;
      observer?.disconnect();
      chartRef.current?.dispose();
      chartRef.current = null;
    };
  }, [backgroundLines]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      eventIndexRef.current =
        (eventIndexRef.current + 1) % operationEvents.length;
      const nextEvent = operationEvents[eventIndexRef.current];
      const now = new Date();
      const timestamp =
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");
      const liveEvent = { ...nextEvent, time: timestamp };

      setActiveEvent(liveEvent);
      setRecentEvents((current) => [liveEvent, ...current].slice(0, 3));
      setMetrics((current) =>
        current.map((metric) =>
          metric.key === liveEvent.type
            ? { ...metric, value: metric.value + 1 }
            : metric
        )
      );
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!chartRef.current || !mapReady) {
      return;
    }

    const activeCity = getCity(activeEvent.city);
    const color = eventColor(activeEvent);
    chartRef.current.setOption({
      series: [
        {
          id: "active-line",
          effect: { color },
          lineStyle: { color },
          data: [
            {
              fromName: "郑州",
              toName: activeCity.name,
              coords: [hub.coordinates, activeCity.coordinates]
            }
          ]
        },
        {
          id: "active-city",
          itemStyle: {
            color,
            shadowColor: color
          },
          data: [
            {
              name: activeCity.name,
              value: [...activeCity.coordinates, 20],
              label: {
                formatter: activeCity.name + " · " + activeEvent.label
              }
            }
          ]
        }
      ]
    });
  }, [activeEvent, mapReady]);

  return (
    <>
      <div className="hero-network" aria-label="全国联合运营网络动态地图">
        <div
          className={
            mapReady
              ? "hero-network__echarts is-ready"
              : "hero-network__echarts"
          }
          ref={chartElementRef}
        />
        {!mapReady && (
          <div className="hero-network__fallback" aria-hidden="true">
            <div className="map-outline" />
            {operationCities.map((city) => (
              <span
                className={
                  city.name === "郑州"
                    ? "map-city map-city--hub"
                    : "map-city"
                }
                key={city.name}
                style={{ left: city.x + "%", top: city.y + "%" }}
              >
                <i />
                <b>{city.name}</b>
              </span>
            ))}
          </div>
        )}
        <div className="network-label">
          <span />
          全国联合运营网络
        </div>
      </div>

      <div className="hero-console">
        <div className="container hero-console__inner">
          <div className="hero-console__metrics" aria-label="今日经营数据">
            {metrics.map((metric, index) => (
              <div
                className={index === 0 ? "metric metric--primary" : "metric"}
                key={metric.key}
              >
                <span>{metric.label}</span>
                <strong>{metric.value.toLocaleString("zh-CN")}</strong>
              </div>
            ))}
          </div>
          <div className="hero-console__activity" aria-live="polite">
            <span className="activity-status">
              <i />
              最近动态
            </span>
            <div className="activity-rail">
              {recentEvents.map((event) => (
                <p key={event.id + event.time}>
                  <time>{event.time}</time>
                  {event.brand}·{event.city}
                  {event.district}　{event.label}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
