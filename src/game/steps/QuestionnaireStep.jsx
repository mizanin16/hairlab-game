import React, { useState, useMemo } from "react";
import { useGame } from "../GameContext";

// Наши 10 вопросов
const QUESTIONS = [
    {
        id: "diet_quality",
        question: "Как вы оцениваете своё ежедневное питание?",
        options: [
            "Сбалансированное, много овощей и белка",
            "Среднее, иногда перекусываю чем попало",
            "Питание нерегулярное, много фастфуда",
            "Затрудняюсь ответить",
        ],
    },
    {
        id: "water",
        question: "Сколько чистой воды вы пьёте в день?",
        options: ["< 1 литра", "1–1.5 литра", "1.5–2 литра", "> 2 литров"],
    },
    {
        id: "stress",
        question: "Уровень стресса в последние недели?",
        options: [
            "Низкий",
            "Средний",
            "Высокий",
            "Очень высокий / хронический стресс",
        ],
    },
    {
        id: "sleep",
        question: "Сколько вы обычно спите?",
        options: ["< 6 часов", "6–7 часов", "7–8 часов", "> 8 часов"],
    },
    {
        id: "activity",
        question: "Физическая активность?",
        options: [
            "Ежедневно, тренировки / ходьба",
            "Пару раз в неделю",
            "Редко",
            "Практически отсутствует",
        ],
    },
    {
        id: "supplements",
        question: "Принимаете ли витамины или БАДы?",
        options: [
            "Регулярно",
            "Иногда курсами",
            "Редко",
            "Не принимаю",
        ],
    },
    {
        id: "alcohol",
        question: "Употребляете алкоголь?",
        options: [
            "Почти никогда",
            "Умеренно 1–2 раза/нед",
            "Часто",
            "Затрудняюсь ответить",
        ],
    },
    {
        id: "hair_state",
        question: "Как бы вы описали текущее состояние волос?",
        options: [
            "Густые и здоровые",
            "Нормальные",
            "Ослабленные / ломкие",
            "Выпадают, требуют восстановления",
        ],
    },
    {
        id: "skin_state",
        question: "Состояние кожи?",
        options: [
            "Чистая, без проблем",
            "Иногда возникают высыпания",
            "Частые воспаления",
            "Очень чувствительная",
        ],
    },
    {
        id: "chronic",
        question: "Есть ли хронические состояния?",
        options: [
            "Нет",
            "Да, лёгкие",
            "Да, умеренные",
            "Да, требующие наблюдения",
        ],
    },
];

// Компонент одной карточки вопроса
function QuestionCard({ question, options, answer, onAnswer }) {
    return (
        <div
            style={{
                padding: 16,
                borderRadius: 14,
                border: "1px solid #e5e7eb",
                background: "#ffffff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                marginBottom: 16,
            }}
        >
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>
                {question}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {options.map((opt, i) => (
                    <label
                        key={i}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                        }}
                    >
                        <input
                            type="radio"
                            name={question}
                            checked={answer === opt}
                            onChange={() => onAnswer(opt)}
                        />
                        <span style={{ fontSize: 14 }}>{opt}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}

export function QuestionnaireStep() {
    const { goNext, goPrev, addScore, saveQuestionnaire } = useGame();

    // ответы пользователя
    const [answers, setAnswers] = useState({});

    const progress = useMemo(() => {
        return Math.round(
            (Object.keys(answers).length / QUESTIONS.length) * 100
        );
    }, [answers]);

    const allAnswered = Object.keys(answers).length === QUESTIONS.length;

    const handleFinish = () => {
        if (!allAnswered) return;

        // В контексте можно сохранить результаты:
        if (saveQuestionnaire) {
            saveQuestionnaire(answers);
        }

        addScore("science", 2);
        addScore("accuracy", 3);

        goNext();
    };

    return (
        <div>
            <h2>Анкета</h2>

            <p style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}>
                Ответьте на вопросы — это поможет точнее интерпретировать ваш анализ.
            </p>

            {/* ПРОГРЕСС */}
            <div
                style={{
                    margin: "12px 0 20px 0",
                    background: "#f3f4f6",
                    height: 10,
                    borderRadius: 999,
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: `${progress}%`,
                        height: "100%",
                        background: "linear-gradient(90deg, #4f46e5, #22c55e)",
                        transition: "0.3s",
                    }}
                />
            </div>

            {/* КАРТОЧКИ ВОПРОСОВ */}
            {QUESTIONS.map((q) => (
                <QuestionCard
                    key={q.id}
                    question={q.question}
                    options={q.options}
                    answer={answers[q.id]}
                    onAnswer={(value) =>
                        setAnswers((prev) => ({ ...prev, [q.id]: value }))
                    }
                />
            ))}

            {/* КНОПКИ */}
            <div
                style={{
                    marginTop: 12,
                    display: "flex",
                    justifyContent: "space-between",
                }}
            >
                <button onClick={goPrev}>← Назад</button>

                <button
                    onClick={handleFinish}
                    disabled={!allAnswered}
                    style={{
                        opacity: allAnswered ? 1 : 0.5,
                        cursor: allAnswered ? "pointer" : "not-allowed",
                    }}
                >
                    Завершить анкету →
                </button>
            </div>

            <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
                Прогресс: {progress}%
            </div>
        </div>
    );
}
