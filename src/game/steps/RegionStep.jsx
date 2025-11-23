import React, { useState } from "react";
import { useGame } from "../GameContext";
import { REGIONS, detectRegionMock, searchRegions } from "../regionsData";

export function RegionStep() {
    const { goNext, goPrev, setRegion, setRegionalProfile } = useGame();
    const [query, setQuery] = useState("");
    const [selectedRegionId, setSelectedRegionId] = useState(null);

    const results = searchRegions(query);

    const handleAutoDetect = () => {
        const detected = detectRegionMock();
        setSelectedRegionId(detected.id);
    };

    const handleConfirm = () => {
        const region = REGIONS.find((r) => r.id === selectedRegionId);
        if (!region) return;
        setRegion({
            id: region.id,
            title: region.title,
            country: region.country,
        });
        setRegionalProfile(region.elements);
        goNext();
    };

    return (
        <div>
            <h2>Выбор региона</h2>
            <p style={{ marginBottom: 12 }}>
                Выбери регион проживания. Это нужно, чтобы учесть региональные
                особенности элементного состава.
            </p>

            {/* Способ 1: автоопределение */}
            <div
                style={{
                    marginBottom: 16,
                    padding: 12,
                    borderRadius: 8,
                    border: "1px solid #e5e7eb",
                    background: "#f9fafb",
                }}
            >
                <strong>Способ 1: Автоматически</strong>
                <p style={{ margin: "4px 0 8px" }}>
                    Эмуляция определения региона по IP. Для прототипа берём условный
                    регион по умолчанию.
                </p>
                <button type="button" onClick={handleAutoDetect}>
                    Определить мой регион автоматически
                </button>
            </div>

            {/* Способ 2: поиск по строке */}
            <div
                style={{
                    marginBottom: 16,
                    padding: 12,
                    borderRadius: 8,
                    border: "1px solid #e5e7eb",
                    background: "#f9fafb",
                }}
            >
                <strong>Способ 2: Ввести город или страну</strong>
                <p style={{ margin: "4px 0 8px" }}>
                    Начни вводить название города, страны или региона.
                </p>
                <input
                    type="text"
                    value={query}
                    placeholder="Например: Прага, Рим, Киев..."
                    onChange={(e) => setQuery(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "8px 10px",
                        borderRadius: 8,
                        border: "1px solid #d1d5db",
                        marginBottom: 8,
                    }}
                />
                <div
                    style={{
                        maxHeight: 120,
                        overflowY: "auto",
                        borderRadius: 8,
                    }}
                >
                    {results.map((r) => (
                        <div
                            key={r.id}
                            onClick={() => setSelectedRegionId(r.id)}
                            style={{
                                padding: "6px 8px",
                                marginBottom: 4,
                                borderRadius: 6,
                                cursor: "pointer",
                                border:
                                    selectedRegionId === r.id
                                        ? "1px solid #4f46e5"
                                        : "1px solid #e5e7eb",
                                background:
                                    selectedRegionId === r.id ? "#eef2ff" : "transparent",
                                fontSize: 14,
                            }}
                        >
                            <div style={{ fontWeight: 500 }}>{r.title}</div>
                            <div style={{ fontSize: 12, opacity: 0.8 }}>
                                {r.country} · примеры городов: {r.cityExamples.join(", ")}
                            </div>
                        </div>
                    ))}
                    {results.length === 0 && (
                        <div style={{ fontSize: 13, opacity: 0.7 }}>
                            Ничего не найдено. Попробуй другое название.
                        </div>
                    )}
                </div>
            </div>

            {/* Способ 3: "картинка-карта" через карточки */}
            <div
                style={{
                    marginBottom: 16,
                    padding: 12,
                    borderRadius: 8,
                    border: "1px solid #e5e7eb",
                    background: "#f9fafb",
                }}
            >
                <strong>Способ 3: Выбрать на условной карте</strong>
                <p style={{ margin: "4px 0 8px" }}>
                    Представь, что это упрощённая карта Европы — выбери регион, где ты
                    живёшь.
                </p>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                        gap: 8,
                    }}
                >
                    {REGIONS.map((r) => (
                        <div
                            key={r.id}
                            onClick={() => setSelectedRegionId(r.id)}
                            style={{
                                padding: 8,
                                borderRadius: 8,
                                cursor: "pointer",
                                border:
                                    selectedRegionId === r.id
                                        ? "2px solid #4f46e5"
                                        : "1px solid #e5e7eb",
                                background:
                                    selectedRegionId === r.id ? "#eef2ff" : "white",
                                fontSize: 13,
                            }}
                        >
                            <div style={{ fontWeight: 600 }}>{r.title}</div>
                            <div style={{ opacity: 0.8 }}>{r.country}</div>
                            <div style={{ fontSize: 11, marginTop: 4 }}>
                                {r.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Навигация */}
            <div style={{ marginTop: 16 }}>
                <button type="button" onClick={goPrev}>
                    Назад
                </button>
                <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={!selectedRegionId}
                    style={{ marginLeft: 8 }}
                >
                    Подтвердить регион и продолжить
                </button>
            </div>
        </div>
    );
}
