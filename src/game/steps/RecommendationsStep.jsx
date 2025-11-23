import React, { useMemo } from "react";
import { useGame } from "../GameContext";

// Рекомендации автоматически привязываются к статусам элементов:
// понижен → нужно добавить
// повышен → нужно ограничить

const ELEMENT_RECOMMENDATIONS = {
    Zn: {
        foodsUp: ["морепродукты", "говядина", "тыквенные семечки", "орехи"],
        foodsDown: ["избыток не встречается часто — ограничивать не требуется"],
        lifestyle: ["уменьшить стресс", "избегать избытка сладкого"],
    },
    Fe: {
        foodsUp: ["красное мясо", "печень", "гречка", "шпинат"],
        foodsDown: ["кофе во время еды", "чёрный чай сразу после приёма пищи"],
        lifestyle: ["увеличить физическую активность"],
    },
    Mg: {
        foodsUp: ["орехи", "зелень", "авокадо", "овсянка"],
        foodsDown: ["убрать сладкие газировки", "уменьшить кофеин"],
        lifestyle: ["медитации 10 минут в день"],
    },
    Se: {
        foodsUp: ["бразильские орехи (1–2 шт/день)", "яйца", "рыба"],
        foodsDown: ["нет необходимости ограничивать"],
        lifestyle: ["регулярный сон 7–8 часов"],
    },
    Ca: {
        foodsUp: ["творог", "сыры", "семена кунжута"],
        foodsDown: ["молоко 3.2%", "сливки", "кальций-содержащие добавки"],
        lifestyle: ["утренняя зарядка"],
    },
    Cu: {
        foodsUp: ["орехи", "какао", "нут", "морская рыба"],
        foodsDown: ["избыток витамина C может снижать всасывание меди"],
        lifestyle: ["баланс сна и отдыха"],
    },
};

export function RecommendationsStep() {
    const { goPrev, scores, analysis, userRegion, finalProfile } = useGame();

    // Если в GameContext нет finalProfile, берём профиль напрямую из analysis
    const profile = finalProfile || analysis || [];

    // Группируем элементы по статусам
    const deficits = profile.filter((e) => e.status === "понижен");
    const excesses = profile.filter((e) => e.status === "повышен");
    const normals = profile.filter((e) => e.status === "норма");

    // Формируем мини-квесты
    const quests = useMemo(() => {
        const list = [];

        if (deficits.find((e) => e.id === "Mg"))
            list.push({
                id: "mg_relax",
                text: "Сделать дыхательную практику 3 минуты перед сном",
            });

        if (deficits.find((e) => e.id === "Zn"))
            list.push({
                id: "zinc_food",
                text: "Добавить в рацион 20–30 г орехов сегодня",
            });

        if (excesses.find((e) => e.id === "Ca"))
            list.push({
                id: "less_dairy",
                text: "Устроить день без молока и сливок",
            });

        if (list.length === 0) {
            list.push({
                id: "universal",
                text: "Пройтись пешком 15 минут — идеально после еды",
            });
        }

        return list;
    }, [deficits, excesses]);

    return (
        <div>
            <h2>Персональные рекомендации</h2>

            <p style={{ fontSize: 14, opacity: 0.85, marginBottom: 16 }}>
                Рекомендации сформированы на основе вашего элементного профиля, региона и
                ответов в анкете.
            </p>

            {/* БЛОК: ДЕФИЦИТЫ */}
            <h3 style={{ fontSize: 16, marginBottom: 6 }}>Что добавить в рацион</h3>
            {deficits.length === 0 && (
                <p style={{ fontSize: 13, opacity: 0.7 }}>Дефициты не выявлены 🎉</p>
            )}
            {deficits.map((el) => {
                const rec = ELEMENT_RECOMMENDATIONS[el.id];
                return (
                    <div
                        key={el.id}
                        style={{
                            padding: 12,
                            borderRadius: 12,
                            border: "1px solid #d1fae5",
                            background: "#f0fdf4",
                            marginBottom: 10,
                            fontSize: 13,
                        }}
                    >
                        <b>{el.name}</b> — уровень ниже нормы.
                        <div style={{ marginTop: 6, marginBottom: 4 }}>
                            <b>Добавить продукты:</b>
                        </div>
                        <ul style={{ marginTop: 0, paddingLeft: 20 }}>
                            {rec.foodsUp.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>

                        <div style={{ marginTop: 6 }}>
                            <b>Образ жизни:</b> {rec.lifestyle.join(", ")}
                        </div>
                    </div>
                );
            })}

            {/* БЛОК: ИЗБЫТКИ */}
            <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 20 }}>
                Что стоит ограничить
            </h3>
            {excesses.length === 0 && (
                <p style={{ fontSize: 13, opacity: 0.7 }}>Выраженных избытков нет 👍</p>
            )}
            {excesses.map((el) => {
                const rec = ELEMENT_RECOMMENDATIONS[el.id];
                return (
                    <div
                        key={el.id}
                        style={{
                            padding: 12,
                            borderRadius: 12,
                            border: "1px solid #fef3c7",
                            background: "#fffbeb",
                            marginBottom: 10,
                            fontSize: 13,
                        }}
                    >
                        <b>{el.name}</b> — выше нормы.
                        <div style={{ marginTop: 6, marginBottom: 4 }}>
                            <b>Ограничить:</b>
                        </div>
                        <ul style={{ marginTop: 0, paddingLeft: 20 }}>
                            {rec.foodsDown.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>
                    </div>
                );
            })}

            {/* НОРМА */}
            <h3 style={{ fontSize: 16, marginTop: 20, marginBottom: 6 }}>
                Что уже в норме
            </h3>
            {normals.length === 0 ? (
                <p style={{ fontSize: 13, opacity: 0.7 }}>
                    Все ключевые элементы требуют внимания.
                </p>
            ) : (
                <div
                    style={{
                        padding: 12,
                        borderRadius: 12,
                        border: "1px solid #e5e7eb",
                        background: "#ffffff",
                        fontSize: 13,
                    }}
                >
                    Поддерживайте текущий баланс:
                    <ul style={{ paddingLeft: 20, marginTop: 6 }}>
                        {normals.map((el) => (
                            <li key={el.id}>{el.name}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* МИНИ-КВЕСТЫ */}
            <h3 style={{ fontSize: 16, marginTop: 24, marginBottom: 6 }}>
                Мини-квесты на сегодня
            </h3>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                }}
            >
                {quests.map((q) => (
                    <div
                        key={q.id}
                        style={{
                            padding: 12,
                            borderRadius: 10,
                            background: "#eef2ff",
                            border: "1px solid #c7d2fe",
                            fontSize: 13,
                        }}
                    >
                        ⭐ {q.text}
                    </div>
                ))}
            </div>

            {/* КНОПКА */}
            <div
                style={{
                    marginTop: 20,
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <button onClick={goPrev}>← Назад к анализу</button>
            </div>
        </div>
    );
}
