import React, { useState, useEffect } from "react";
import { useGame } from "../GameContext";
import { motion, AnimatePresence } from "framer-motion";

// В реальном проекте сюда можно подгружать лаборатории из API или JSON
const LABS = [
    {
        id: "lab1",
        name: "MD Лаб",
        address: "ул. Тестовая, 12",
        distance: 1.2,
        rating: 4.7,
        type: "Медицинская лаборатория",
    },
    {
        id: "lab2",
        name: "Инвитро",
        address: "пр. Здоровья, 45",
        distance: 2.8,
        rating: 4.8,
        type: "Диагностический центр",
    },
    {
        id: "lab3",
        name: "Хеликс",
        address: "ул. Клиническая, 5",
        distance: 3.1,
        rating: 4.6,
        type: "Лабораторная сеть",
    },
];

export function LabSelectionStep() {
    const { goNext, goPrev, addScore, userRegion } = useGame();

    const [selectedLab, setSelectedLab] = useState(null);
    const [filter, setFilter] = useState("");

    const filteredLabs = LABS.filter((l) =>
        l.name.toLowerCase().includes(filter.toLowerCase())
    );

    const handleSelect = (labId) => {
        setSelectedLab(labId);
        addScore("accuracy", 1);
    };

    return (
        <div>
            <h2>Выбор лаборатории</h2>

            <p style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}>
                На основе вашего региона мы подобрали ближайшие доступные лаборатории,
                где можно сдать образец волос для ЭМ-анализа.
            </p>

            {/* Регион пользователя */}
            <div
                style={{
                    padding: 12,
                    borderRadius: 10,
                    background: "#eef2ff",
                    border: "1px solid #c7d2fe",
                    marginBottom: 16,
                    fontSize: 13,
                }}
            >
                🌍 Ваш регион: <b>{userRegion?.city || "Не определён"}</b>
            </div>

            {/* Поисковая строка */}
            <input
                type="text"
                placeholder="Найти лабораторию..."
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
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {filteredLabs.map((lab) => {
                    const isSelected = selectedLab === lab.id;

                    return (
                        <motion.div
                            key={lab.id}
                            whileHover={{ scale: 1.01 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => handleSelect(lab.id)}
                            style={{
                                padding: 14,
                                borderRadius: 14,
                                border: isSelected ? "2px solid #4f46e5" : "1px solid #e5e7eb",
                                background: isSelected ? "#eef2ff" : "#ffffff",
                                cursor: "pointer",
                                boxShadow: isSelected
                                    ? "0 2px 8px rgba(79,70,229,0.25)"
                                    : "0 1px 3px rgba(0,0,0,0.08)",
                            }}
                        >
                            <div style={{ fontSize: 16, fontWeight: 600 }}>{lab.name}</div>
                            <div style={{ fontSize: 13, opacity: 0.8 }}>{lab.type}</div>

                            <div
                                style={{
                                    marginTop: 6,
                                    fontSize: 13,
                                    color: "#4b5563",
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}
                            >
                                <span>{lab.address}</span>
                                <span>{lab.distance} км</span>
                            </div>

                            <div style={{ marginTop: 6, fontSize: 13, color: "#6b7280" }}>
                                ⭐ Оценка: {lab.rating}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Сообщение об отсутствии результатов */}
            {filteredLabs.length === 0 && (
                <div
                    style={{
                        marginTop: 12,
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

            {/* Кнопки навигации */}
            <div
                style={{
                    marginTop: 20,
                    display: "flex",
                    justifyContent: "space-between",
                }}
            >
                <button type="button" onClick={goPrev}>
                    ← Назад
                </button>
                <button
                    type="button"
                    disabled={!selectedLab}
                    onClick={goNext}
                    style={{
                        opacity: selectedLab ? 1 : 0.5,
                        cursor: selectedLab ? "pointer" : "not-allowed",
                    }}
                >
                    Продолжить →
                </button>
            </div>
        </div>
    );
}
