import React, { useMemo } from "react";
import { useGame } from "../GameContext";

const ELEMENTS = [
    {
        id: "Zn",
        name: "Цинк (Zn)",
        role: "иммунитет, кожа, волосы",
    },
    {
        id: "Fe",
        name: "Железо (Fe)",
        role: "кислород, энергия",
    },
    {
        id: "Mg",
        name: "Магний (Mg)",
        role: "стресс, нервная система",
    },
    {
        id: "Se",
        name: "Селен (Se)",
        role: "антиоксидантная защита, щитовидная железа",
    },
    {
        id: "Ca",
        name: "Кальций (Ca)",
        role: "кости, зубы, мышечный тонус",
    },
    {
        id: "Cu",
        name: "Медь (Cu)",
        role: "кроветворение, пигментация",
    },
];

// Условная “модель” расчёта профиля
function computeProfile(scores, questionnaire) {
    // На всякий случай — дефолты, если в контексте нет очков
    const accuracy = scores?.accuracy ?? 0;
    const science = scores?.science ?? 0;

    // Примитивная логика: чем выше “научность” и “точность”,
    // тем ближе показатели к норме.
    const baseShift = Math.max(0, 50 - science * 2 - accuracy); // от 0 до ~50

    return ELEMENTS.map((el, idx) => {
        // “Сырые” значения 0–100
        let value = 50; // база — норма

        switch (el.id) {
            case "Zn":
                value = 50 - baseShift * 0.4;
                break;
            case "Fe":
                value = 50 - baseShift * 0.35;
                break;
            case "Mg":
                value = 50 - baseShift * 0.3;
                break;
            case "Se":
                value = 50 - baseShift * 0.25;
                break;
            case "Ca":
                value = 50 + baseShift * 0.2;
                break;
            case "Cu":
                value = 50 + baseShift * 0.1;
                break;
            default:
                break;
        }

        // Лёгкая вариация по индексу
        value += (idx - 2) * 3;

        if (value < 15) value = 15;
        if (value > 85) value = 85;

        let status;
        if (value < 40) status = "понижен";
        else if (value > 60) status = "повышен";
        else status = "норма";

        return {
            ...el,
            value,
            status,
        };
    });
}

function statusColor(status) {
    switch (status) {
        case "понижен":
            return "#f97373";
        case "повышен":
            return "#facc15";
        case "норма":
        default:
            return "#22c55e";
    }
}

export function AnalysisStep() {
    const { goNext, goPrev, scores, userRegion, questionnaire } = useGame();

    const profile = useMemo(
        () => computeProfile(scores, questionnaire),
        [scores, questionnaire]
    );

    const regionLabel =
        userRegion?.city || userRegion?.region || userRegion?.country || "ваш регион";

    const deficits = profile.filter((e) => e.status === "понижен");
    const excesses = profile.filter((e) => e.status === "повышен");

    return (
        <div>
            <h2>Ваш анализ</h2>

            <p style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}>
                Ниже — условный пример интерпретации вашего элементного профиля по волосам
                с учётом региона и анкетных данных. В реальном сервисе сюда попадут
                фактические результаты лабораторного анализа.
            </p>

            {/* Блок про регион */}
            <div
                style={{
                    padding: 10,
                    borderRadius: 10,
                    background: "#eef2ff",
                    border: "1px solid #c7d2fe",
                    fontSize: 13,
                    marginBottom: 16,
                }}
            >
                🌍 Учитываем особенности: <b>{regionLabel}</b>
                <br />
                <span style={{ opacity: 0.75 }}>
                    В этом регионе чаще встречаются дефициты Mg / Se и умеренный избыток Ca
                    из-за особенностей воды и рациона.
                </span>
            </div>

            {/* Профиль элементов */}
            <h3 style={{ fontSize: 16, marginBottom: 8 }}>Индивидуальный элементный профиль</h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
                    gap: 16,
                    alignItems: "flex-start",
                    marginBottom: 16,
                }}
            >
                {/* Левая колонка — список элементов */}
                <div>
                    {profile.map((el) => (
                        <div
                            key={el.id}
                            style={{
                                padding: 10,
                                borderRadius: 10,
                                border: "1px solid #e5e7eb",
                                background: "#ffffff",
                                marginBottom: 8,
                                fontSize: 13,
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: 4,
                                    alignItems: "center",
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            fontWeight: 600,
                                            fontSize: 14,
                                        }}
                                    >
                                        {el.name}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: 12,
                                            opacity: 0.7,
                                        }}
                                    >
                                        {el.role}
                                    </div>
                                </div>
                                <div
                                    style={{
                                        padding: "2px 8px",
                                        borderRadius: 999,
                                        fontSize: 11,
                                        background: statusColor(el.status),
                                        color: "white",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.06em",
                                        fontWeight: 600,
                                    }}
                                >
                                    {el.status}
                                </div>
                            </div>

                            {/* Мини-бар */}
                            <div
                                style={{
                                    height: 8,
                                    borderRadius: 999,
                                    background: "#f3f4f6",
                                    overflow: "hidden",
                                }}
                            >
                                <div
                                    style={{
                                        width: `${el.value}%`,
                                        height: "100%",
                                        background:
                                            el.status === "норма"
                                                ? "linear-gradient(90deg, #22c55e, #4ade80)"
                                                : el.status === "понижен"
                                                    ? "linear-gradient(90deg, #f97373, #ef4444)"
                                                    : "linear-gradient(90deg, #facc15, #eab308)",
                                        transition: "width 0.4s ease",
                                    }}
                                />
                            </div>
                            <div
                                style={{
                                    marginTop: 4,
                                    fontSize: 11,
                                    opacity: 0.7,
                                }}
                            >
                                Условный уровень: {Math.round(el.value)} / 100
                            </div>
                        </div>
                    ))}
                </div>

                {/* Правая колонка — резюме */}
                <div
                    style={{
                        padding: 12,
                        borderRadius: 12,
                        border: "1px solid #e5e7eb",
                        background: "#f9fafb",
                        fontSize: 13,
                    }}
                >
                    <div
                        style={{
                            fontWeight: 600,
                            marginBottom: 6,
                            fontSize: 14,
                        }}
                    >
                        Краткое резюме по профилю
                    </div>

                    <ul style={{ paddingLeft: 18, marginTop: 6, marginBottom: 8 }}>
                        {deficits.length > 0 ? (
                            <li>
                                Возможные дефициты:{" "}
                                <b>{deficits.map((d) => d.id).join(", ")}</b>.
                                Это может влиять на энергию, стрессоустойчивость и
                                качество кожи/волос.
                            </li>
                        ) : (
                            <li>Явных выраженных дефицитов по ключевым элементам не выявлено.</li>
                        )}

                        {excesses.length > 0 ? (
                            <li style={{ marginTop: 4 }}>
                                Возможные избытки: <b>{excesses.map((e) => e.id).join(", ")}</b>.{" "}
                                Важно обратить внимание на воду, добавки и рацион.
                            </li>
                        ) : (
                            <li style={{ marginTop: 4 }}>
                                Выраженных избытков по профилю не отмечается.
                            </li>
                        )}

                        <li style={{ marginTop: 4 }}>
                            Учитывая анкету (питание, сон, стресс), ваш профиль может улучшиться
                            за счёт коррекции рациона и режима.
                        </li>
                    </ul>

                    <div
                        style={{
                            marginTop: 6,
                            padding: 8,
                            borderRadius: 8,
                            background: "#eef2ff",
                            border: "1px dashed #c7d2fe",
                            fontSize: 12,
                            color: "#4b5563",
                        }}
                    >
                        ⚠️ Важно: это демонстрационная визуализация. Для постановки диагнозов
                        и назначения терапии необходим очный врач и реальный лабораторный
                        анализ.
                    </div>
                </div>
            </div>

            {/* Сравнение с регионом (условное) */}
            <h3 style={{ fontSize: 16, marginBottom: 8 }}>Сравнение с регионом</h3>
            <div
                style={{
                    padding: 12,
                    borderRadius: 12,
                    border: "1px solid #e5e7eb",
                    background: "#ffffff",
                    fontSize: 13,
                    marginBottom: 16,
                }}
            >
                <div style={{ marginBottom: 6 }}>
                    В среднем по региону чаще всего встречаются:
                </div>
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                        marginBottom: 8,
                    }}
                >
                    <span
                        style={{
                            padding: "4px 8px",
                            borderRadius: 999,
                            background: "#fee2e2",
                            fontSize: 12,
                        }}
                    >
                        Дефицит Mg / Se
                    </span>
                    <span
                        style={{
                            padding: "4px 8px",
                            borderRadius: 999,
                            background: "#e0f2fe",
                            fontSize: 12,
                        }}
                    >
                        Лёгкий избыток Ca
                    </span>
                    <span
                        style={{
                            padding: "4px 8px",
                            borderRadius: 999,
                            background: "#fef9c3",
                            fontSize: 12,
                        }}
                    >
                        Нестабильный уровень Fe
                    </span>
                </div>

                <div style={{ fontSize: 12, opacity: 0.8 }}>
                    Ваш профиль частично совпадает/отличается от среднего по региону. На
                    следующем шаге вы получите конкретные рекомендации по питанию и образу
                    жизни с учётом этих особенностей.
                </div>
            </div>

            {/* Кнопки навигации */}
            <div
                style={{
                    marginTop: 16,
                    display: "flex",
                    justifyContent: "space-between",
                }}
            >
                <button onClick={goPrev}>← Назад</button>
                <button onClick={goNext}>Получить рекомендации →</button>
            </div>
        </div>
    );
}
