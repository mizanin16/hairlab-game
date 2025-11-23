import React from "react";
import { useGame } from "../GameContext";
import { GAME_STEPS } from "../GameContext";

const STEP_LABELS = {
    welcome: "Старт",
    region: "Регион",
    regionStats: "Статистика",
    instructions: "Инструкция",
    labs: "Лаборатория",
    waiting: "Ожидание",
    questionnaire: "Анкета",
    analysis: "Анализ",
    recommendations: "Рекомендации",
};

export function StepProgress() {
    const { step } = useGame();
    const currentIndex = GAME_STEPS.indexOf(step);
    const percent =
        (currentIndex / Math.max(1, GAME_STEPS.length - 1)) * 100;

    return (
        <div style={{ marginBottom: "16px" }}>
            <div style={{ fontSize: "14px", marginBottom: "4px" }}>
                Этап: {STEP_LABELS[step]} ({currentIndex + 1} / {GAME_STEPS.length})
            </div>
            <div
                style={{
                    height: "8px",
                    background: "#e5e7eb",
                    borderRadius: "999px",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: `${percent}%`,
                        height: "100%",
                        background: "#4f46e5",
                        transition: "width 0.3s ease",
                    }}
                />
            </div>
        </div>
    );
}
