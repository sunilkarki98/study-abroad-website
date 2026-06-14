"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import Container from "../ui/Container";

const HIGHLIGHTED: Record<string, string> = {
    "124": "Canada",
    "840": "United States of America",
    "826": "United Kingdom",
    "250": "France",
    "392": "Japan",
    "356": "India",
    "36": "Australia",
};

// Coordinates placed visually inside each country
const LABEL_POSITIONS: Record<string, [number, number]> = {
    "124": [-96, 60],
    "840": [-98, 38],
    "826": [-2, 53],
    "250": [2, 46],
    "392": [138, 37],
    "356": [80, 22],
    "36": [134, -26],   // inside Australia
};

const SMALL_COUNTRIES = new Set(["826", "250", "392"]);

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const WIDTH = 1000;
const HEIGHT = 500;

export default function MapBannerSection() {
    const svgRef = useRef<SVGSVGElement>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;

        async function draw() {
            const res = await fetch(GEO_URL);
            const topo = (await res.json()) as Topology;
            if (cancelled) return;

            const projection = d3
                .geoNaturalEarth1()
                .scale(195)                                       // much larger
                .translate([WIDTH / 2 - 20, HEIGHT / 2 + 40]);   // shift down so top isn't clipped

            const pathGen = d3.geoPath().projection(projection);

            const countries = feature(
                topo,
                topo.objects.countries as GeometryCollection
            );

            const svg = svgRef.current;
            if (!svg) return;
            while (svg.firstChild) svg.removeChild(svg.firstChild);

            // ── Country paths ──────────────────────────────────────────
            (countries as GeoJSON.FeatureCollection).features.forEach((f) => {
                const id = String((f as any).id);
                const hit = id in HIGHLIGHTED;

                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", pathGen(f) ?? "");
                path.setAttribute("fill", hit ? "#e8600a" : "#0f1729");
                path.setAttribute("stroke", "#3d4fc4");
                path.setAttribute("stroke-width", "0.7");
                svg.appendChild(path);
            });

            // ── Labels ─────────────────────────────────────────────────
            const entries = Object.entries(LABEL_POSITIONS);
            const sorted = [
                ...entries.filter(([id]) => !SMALL_COUNTRIES.has(id)),
                ...entries.filter(([id]) => SMALL_COUNTRIES.has(id)),
            ];

            sorted.forEach(([id, coords]) => {
                const name = HIGHLIGHTED[id];
                const point = projection(coords);
                if (!point) return;

                const isSmall = SMALL_COUNTRIES.has(id);
                const [px, py] = point;

                const g = document.createElementNS("http://www.w3.org/2000/svg", "g");

                if (isSmall) {
                    const offsetY = -22;

                    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                    line.setAttribute("x1", "0");
                    line.setAttribute("y1", String(offsetY + 2));
                    line.setAttribute("x2", "0");
                    line.setAttribute("y2", "-2");
                    line.setAttribute("stroke", "white");
                    line.setAttribute("stroke-width", "0.8");
                    line.setAttribute("opacity", "0.6");
                    g.appendChild(line);

                    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                    dot.setAttribute("r", "3");
                    dot.setAttribute("fill", "white");
                    g.appendChild(dot);

                    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
                    text.setAttribute("x", "0");
                    text.setAttribute("y", String(offsetY));
                    text.setAttribute("text-anchor", "middle");
                    text.setAttribute("fill", "white");
                    text.setAttribute("stroke", "rgba(0,0,0,0.7)");
                    text.setAttribute("stroke-width", "2.5");
                    text.setAttribute("paint-order", "stroke fill");
                    text.setAttribute("font-size", "13");
                    text.setAttribute("font-weight", "700");
                    text.setAttribute("font-family", "system-ui, sans-serif");
                    text.textContent = name;
                    g.appendChild(text);
                } else {
                    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
                    text.setAttribute("x", "0");
                    text.setAttribute("y", "4");
                    text.setAttribute("text-anchor", "middle");
                    text.setAttribute("fill", "white");
                    text.setAttribute("stroke", "rgba(0,0,0,0.7)");
                    text.setAttribute("stroke-width", "3");
                    text.setAttribute("paint-order", "stroke fill");
                    text.setAttribute("font-size", id === "840" ? "14" : "15");
                    text.setAttribute("font-weight", "700");
                    text.setAttribute("font-family", "system-ui, sans-serif");
                    text.textContent = name;
                    g.appendChild(text);
                }

                g.setAttribute("transform", `translate(${px}, ${py})`);
                svg.appendChild(g);
            });

            setReady(true);
        }

        draw();
        return () => { cancelled = true; };
    }, []);

    return (
        <section className="bg-[#2C5EAD] py-16 md:py-20">
            <Container>
                <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-0">
                    {/* Left — Text */}
                    <div className="w-full text-center lg:w-[40%] lg:text-left">
                        <h2 className="mb-6 text-[20px] leading-tight text-white md:text-[34px]">
                            Accelerating your academic growth overseas
                        </h2>
                        <p className="text-[12px] font-medium leading-[1.9] text-white md:text-[14px]">
                            With over three decades of expertise, EduService is
                            a leading global education consultancy in Nepal,
                            representing more than 500 institutions across 18
                            countries. Operating 11 centers in Nepal and one in
                            Sydney, we support over 10,000 students each year
                            through test preparation, personalized counseling,
                            and strong partnerships with top global
                            universities. We assist students in Nepal and
                            worldwide by identifying the best academic programs,
                            preparing complete application files, and guiding
                            them through visa approvals. Trusted for decades,
                            EduService helps students achieve their study-abroad
                            goals in the USA, UK, Australia, Canada, and beyond.
                        </p>
                    </div>

                    {/* Right — World Map */}
                    <div className="w-full lg:w-[64%]">
                        {!ready && (
                            <div className="flex aspect-[1000/430] items-center justify-center">
                                <span className="text-white/40 text-sm">Loading map…</span>
                            </div>
                        )}
                        <svg
                            ref={svgRef}
                            viewBox={`0 15 ${WIDTH} 415`}
                            className="h-full w-full"
                            style={{ display: ready ? "block" : "none" }}
                            aria-label="World map highlighting study destinations"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}