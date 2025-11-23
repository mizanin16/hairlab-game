import React from "react";
import { useGame } from "../GameContext";

const LABELS = {
    Ca: "Кальций (Ca)",
    Mg: "Магний (Mg)",
    Zn: "Цинк (Zn)",
    Fe: "Железо (Fe)",
    Se: "Селен (Se)",
    Cu: "Медь (Cu)",
};

const STATUS_TEXT = {
    low: "чаще понижен",
    normal: "как правило в норме",
    high: "чаще повышен",
};

const STATUS_COLOR = {
    low: "#ef4444", // красный
    normal: "#10b981", // зелёный
    high: "#f59e0b", // жёлтый
};

export function RegionStatsStep() {
    const { goNext, goPrev, region, regionalProfile } = useGame();

    if (!region || !regionalProfile) {
        return (
            <div>
                <h2>Региональная статистика</h2>
                <p>
                    Регион ещё не выбран. Вернись назад и выбери регион проживания.
                </p>
                <button onClick={goPrev}>Назад</button>
            </div>
        );
    }

    return (
        <div>
            <h2>Региональная микроэлементная статистика</h2>
            <p style={{ marginBottom: 12 }}>
                Регион: <strong>{region.title}</strong> ({region.country})
            </p>
            <p style={{ fontSize: 14, opacity: 0.8, marginBottom: 16 }}>
                Ниже показаны усреднённые тенденции по элементам для выбранного
                региона. Это не диагноз, а ориентир для интерпретации твоего анализа.
            </p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 12,
                    marginBottom: 20,
                }}
            >
                {Object.entries(regionalProfile).map(([key, status]) => (
                    <div
                        key={key}
                        style={{
                            padding: 10,
                            borderRadius: 10,
                            border: "1px solid #e5e7eb",
                            background: "#ffffff",
                            fontSize: 14,
                        }}
                    >
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>
                            {LABELS[key] || key}
                        </div>
                        <div style={{ fontSize: 13, marginBottom: 6 }}>
                            В регионе этот элемент{" "}
                            <span style={{ fontWeight: 500 }}>
                {STATUS_TEXT[status] || status}
              </span>
                            .
                        </div>
                        <div
                            style={{
                                height: 6,
                                borderRadius: 999,
                                background: "#f3f4f6",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    width:
                                        status === "low"
                                            ? "25%"
                                            : status === "normal"
                                                ? "60%"
                                                : "90%",
                                    height: "100%",
                                    background: STATUS_COLOR[status] || "#9ca3af",
                                    transition: "width 0.3s ease",
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 12 }}>
                На следующем шаге ты получишь инструкцию по сдаче анализа волос и
                сможешь узнать свой индивидуальный элементный статус.
            </div>

            <div>
                <button onClick={goPrev}>Назад</button>
                <button style={{ marginLeft: 8 }} onClick={goNext}>
                    Узнать свой элементный статус
                </button>
            </div>
        </div>
    );
}
