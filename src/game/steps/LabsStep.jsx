import React, { useState, useMemo } from "react";
import { useGame } from "../GameContext";

// Пока что — моковые данные. Потом можно подменить на реальные из API или JSON.
const LABS = [
    {
        id: "lab1",
        name: "MD Лаб",
        address: "ул. Тестовая, 12",
        distance: 1.2,
        rating: 4.7,
        type: "Медицинская лаборатория",
        city: "Ваш город",
    },
    {
        id: "lab2",
        name: "Инвитро",
        address: "пр. Здоровья, 45",
        distance: 2.8,
        rating: 4.8,
        type: "Диагностический центр",
        city: "Ваш город",
    },
    {
        id: "lab3",
        name: "Хеликс",
        address: "ул. Клиническая, 5",
        distance: 3.1,
        rating: 4.6,
        type: "Лабораторная сеть",
        city: "Ваш город",
    },
];

export function LabsStep() {
    const { goNext, goPrev, addScore, userRegion } = useGame();

    const [selectedLabId, setSelectedLabId] = useState(null);
    const [filter, setFilter] = useState("");

    const filteredLabs = useMemo(() => {
        const q = filter.trim().toLowerCase();
        if (!q) return LABS;
        return LABS.filter(
            (lab) =>
                lab.name.toLowerCase().includes(q) ||
                lab.address.toLowerCase().includes(q) ||
                lab.city.toLowerCase().includes(q)
        );
    }, [filter]);

    const selectedLab = LABS.find((l) => l.id === selectedLabId) || null;

    const handleSelect = (id) => {
        setSelectedLabId(id);
        if (addScore) {
            addScore("accuracy", 1);
        }
    };

    const handleSubmit = () => {
        if (!selectedLab) return;
        // здесь в будущем можно сохранить выбранную лабораторию в контекст
        // например: setChosenLab(selectedLab)
        if (addScore) {
            addScore("reputation", 1);
        }
        goNext();
    };

    const regionLabel =
        userRegion?.city || userRegion?.region || userRegion?.country || "Ваш регион";

    return (
        <div>
            <h2>Выбор лаборатории</h2>

            <p style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}>
                Выберите лабораторию, в которую вы отнесёте конверт с волосами.
                Позже мы будем считать, что именно туда был доставлен образец.
            </p>

            {/* Блок региона */}
            <div
                style={{
                    padding: 10,
                    borderRadius: 10,
                    background: "#eef2ff",
                    border: "1px solid #c7d2fe",
                    fontSize: 13,
                    marginBottom: 12,
                }}
            >
                🌍 Регион: <b>{regionLabel}</b>
            </div>

            {/* Поиск */}
            <input
                type="text"
                placeholder="Найти лабораторию по названию или адресу..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid #d1d5db",
                    marginBottom: 12,
                    fontSize: 14,
                }}
            />

            {/* Список лабораторий */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    marginBottom: 12,
                }}
            >
                {filteredLabs.map((lab) => {
                    const isSelected = lab.id === selectedLabId;
                    return (
                        <div
                            key={lab.id}
                            onClick={() => handleSelect(lab.id)}
                            style={{
                                padding: 14,
                                borderRadius: 14,
                                border: isSelected ? "2px solid #4f46e5" : "1px solid #e5e7eb",
                                background: isSelected ? "#eef2ff" : "#ffffff",
                                cursor: "pointer",
                                boxShadow: isSelected
                                    ? "0 2px 8px rgba(79,70,229,0.18)"
                                    : "0 1px 3px rgba(0,0,0,0.06)",
                                transition: "all 0.15s ease",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: 4,
                                }}
                            >
                                <div>
                                    <div style={{ fontSize: 16, fontWeight: 600 }}>{lab.name}</div>
                                    <div style={{ fontSize: 13, opacity: 0.75 }}>{lab.type}</div>
                                </div>
                                <div
                                    style={{
                                        fontSize: 12,
                                        padding: "4px 8px",
                                        borderRadius: 999,
                                        background: "#f3f4ff",
                                        color: "#4f46e5",
                                        fontWeight: 500,
                                    }}
                                >
                                    ⭐ {lab.rating}
                                </div>
                            </div>

                            <div
                                style={{
                                    fontSize: 13,
                                    color: "#4b5563",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    gap: 8,
                                    flexWrap: "wrap",
                                }}
                            >
                                <span>{lab.address}</span>
                                <span>{lab.distance.toFixed(1)} км</span>
                            </div>

                            {isSelected && (
                                <div
                                    style={{
                                        marginTop: 8,
                                        fontSize: 12,
                                        color: "#4f46e5",
                                    }}
                                >
                                    ✅ Эта лаборатория будет использована в дальнейшем сценарии.
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {filteredLabs.length === 0 && (
                <div
                    style={{
                        marginTop: 8,
                        fontSize: 13,
                        color: "#6b7280",
                        padding: 10,
                        background: "#f9fafb",
                        borderRadius: 8,
                        border: "1px dashed #d1d5db",
                    }}
                >
                    Ничего не найдено. Попробуйте изменить запрос.
                </div>
            )}

            {/* Навигация */}
            <div
                style={{
                    marginTop: 16,
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                }}
            >
                <button type="button" onClick={goPrev}>
                    ← Назад
                </button>
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!selectedLab}
                    style={{
                        opacity: selectedLab ? 1 : 0.5,
                        cursor: selectedLab ? "pointer" : "not-allowed",
                    }}
                >
                    Отнести анализ →
                </button>
            </div>
        </div>
    );
}
