import React, {useState, useEffect} from "react";
import {useGame} from "../GameContext";
import {motion, AnimatePresence} from "framer-motion";

const steps = [
    {
        id: 1,
        key: "prep",
        title: "Подготовка головы",
        subtitle: "Чистые, отдохнувшие волосы — база точного анализа.",
        description:
            "Нам важно убрать стайлинг, не мыть голову в день среза и дать волосам прийти в естественное состояние.",
        tasks: [
            {
                id: "wash",
                label: "Вымыть голову мягким шампунем за 1–2 дня до среза",
            },
            {
                id: "no_styling",
                label: "Не использовать стайлинг в эти дни",
            },
            {
                id: "pause",
                label: "В день среза голову не мыть",
            },
        ],
        accent: "Без этой подготовки анализ часто искажается.",
    },
    {
        id: 2,
        key: "cut",
        title: "Срез прядей",
        subtitle: "Аккуратно собираем материал с нескольких зон головы.",
        description:
            "Чтобы получить репрезентативный образец, техник срезает несколько небольших прядей с разных участков: макушки, висков и затылка.",
        tasks: [
            {
                id: "zones",
                label: "Выбрать несколько зон (макушка, виски, затылок)",
            },
            {
                id: "close_to_root",
                label: "Срезать пряди у корня (1–1,5 см длиной)",
            },
            {
                id: "clean_scissors",
                label: "Использовать чистые ножницы/инструмент",
            },
        ],
        accent:
            "Лучше несколько небольших прядей с разных зон, чем одна большая из одного места.",
    },
    {
        id: 3,
        key: "pack",
        title: "Упаковка образца",
        subtitle: "Главное — сухо, чисто и подписано.",
        description:
            "Влага и пластик портят образец. Нам нужен бумажный конверт и минимум внешних факторов.",
        tasks: [
            {
                id: "paper",
                label: "Положить пряди в бумажный конверт/пакет",
            },
            {
                id: "no_plastic",
                label: "Не использовать полиэтилен и герметичные пакеты",
            },
            {
                id: "label",
                label: "Подписать: ФИО и дата среза",
            },
        ],
        accent:
            "Так лаборатория сможет корректно принять и идентифицировать образец.",
    },
];

const HAIR_ZONES = [
    {
        id: "crown",
        name: "Макушка",
        cx: 150,
        cy: 80,
        angle: 0,
        color: "#4f46e5"
    },
    {
        id: "left_temple",
        name: "Левый висок",
        cx: 95,
        cy: 135,
        angle: -25,
        color: "#8b5cf6"
    },
    {
        id: "right_temple",
        name: "Правый висок",
        cx: 205,
        cy: 135,
        angle: 25,
        color: "#8b5cf6"
    },
    {
        id: "occipital",
        name: "Затылок",
        cx: 150,
        cy: 200,
        angle: 0,
        color: "#6366f1"
    },
];

// Компонент SVG-головы с видом сверху (медицинская схема)
function HeadTopView({cutZones, activeZone, onZoneClick}) {
    return (
        <svg
            viewBox="0 0 300 280"
            style={{
                width: "100%",
                height: "auto",
                maxWidth: 280,
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.08))"
            }}
        >
            <defs>
                {/* Градиенты для объёма */}
                <radialGradient id="headGradient" cx="50%" cy="40%">
                    <stop offset="0%" stopColor="#fef3f2"/>
                    <stop offset="100%" stopColor="#fde6e3"/>
                </radialGradient>

                <radialGradient id="hairGradient" cx="50%" cy="30%">
                    <stop offset="0%" stopColor="#4a4a5e"/>
                    <stop offset="100%" stopColor="#2a2a3a"/>
                </radialGradient>

                {/* Свечение для активной зоны */}
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>

                {/* Паттерн для волос */}
                <pattern id="hairTexture" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="0.5" fill="#1a1a2e" opacity="0.3"/>
                </pattern>
            </defs>

            {/* Основа головы */}
            <ellipse
                cx="150"
                cy="140"
                rx="110"
                ry="125"
                fill="url(#headGradient)"
                stroke="#e5d5d1"
                strokeWidth="2"
            />

            {/* Волосяной покров */}
            <ellipse
                cx="150"
                cy="135"
                rx="115"
                ry="130"
                fill="url(#hairGradient)"
                opacity="0.95"
            />
            <ellipse
                cx="150"
                cy="135"
                rx="115"
                ry="130"
                fill="url(#hairTexture)"
            />

            {/* Центральная часть (пробор/макушка) */}
            <ellipse
                cx="150"
                cy="80"
                rx="35"
                ry="45"
                fill="#3a3a4a"
                opacity="0.4"
            />

            {/* Интерактивные зоны */}
            <g>
                {HAIR_ZONES.map((zone) => (
                    <HairZone
                        key={zone.id}
                        zone={zone}
                        isCut={cutZones.includes(zone.id)}
                        isActive={activeZone === zone.id}
                        onClick={() => onZoneClick(zone.id)}
                    />
                ))}
            </g>

            {/* Направляющие линии (subtle) */}
            <g opacity="0.15" stroke="#111827" strokeWidth="1" strokeDasharray="3,3">
                <line x1="150" y1="40" x2="150" y2="240"/>
                <line x1="60" y1="140" x2="240" y2="140"/>
            </g>
        </svg>
    );
}

// Интерактивная зона с анимацией
function HairZone({zone, isCut, isActive, onClick}) {
    const [showScissors, setShowScissors] = useState(false);

    const handleClick = () => {
        if (isCut) return;
        setShowScissors(true);
        setTimeout(() => {
            onClick();
            setShowScissors(false);
        }, 400);
    };

    return (
        <g>
            {/* Маркер зоны (пульсирующий, если не срезан) */}
            <AnimatePresence>
                {!isCut && (
                    <motion.g>
                        {/* Внешний пульсирующий круг */}
                        <motion.circle
                            cx={zone.cx}
                            cy={zone.cy}
                            r="20"
                            fill={zone.color}
                            initial={{opacity: 0, scale: 0.8}}
                            animate={{
                                opacity: [0.2, 0.4, 0.2],
                                scale: [1, 1.3, 1],
                            }}
                            exit={{opacity: 0, scale: 0}}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        {/* Кликабельная зона */}
                        <motion.circle
                            cx={zone.cx}
                            cy={zone.cy}
                            r="16"
                            fill={zone.color}
                            opacity={isActive ? 0.9 : 0.7}
                            style={{cursor: "pointer"}}
                            onClick={handleClick}
                            whileHover={{scale: 1.15, opacity: 0.9}}
                            whileTap={{scale: 0.95}}
                            filter="url(#glow)"
                        />

                        {/* Номер зоны */}
                        <text
                            x={zone.cx}
                            y={zone.cy}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="white"
                            fontSize="12"
                            fontWeight="600"
                            style={{pointerEvents: "none", userSelect: "none"}}
                        >
                            {HAIR_ZONES.indexOf(zone) + 1}
                        </text>
                    </motion.g>
                )}
            </AnimatePresence>

            {/* Анимация ножниц при клике */}
            <AnimatePresence>
                {showScissors && (
                    <motion.g
                        initial={{opacity: 0, scale: 0.5, rotate: -45}}
                        animate={{
                            opacity: [0, 1, 1, 0],
                            scale: [0.5, 1, 1, 0.8],
                            rotate: [-45, -20, -25, -20]
                        }}
                        exit={{opacity: 0}}
                        transition={{duration: 0.4}}
                        style={{transformOrigin: `${zone.cx}px ${zone.cy}px`}}
                    >
                        <Scissors x={zone.cx - 12} y={zone.cy - 12}/>
                    </motion.g>
                )}
            </AnimatePresence>

            {/* Анимация срезанной пряди */}
            <AnimatePresence>
                {isCut && (
                    <motion.div
                        style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: 3,
                            background: "#10b981",
                            borderRadius: "0 0 10px 10px",
                            transformOrigin: "left",       // перенёс сюда
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                )}


            </AnimatePresence>
        </g>
    );
}

// SVG-иконка ножниц
function Scissors({x, y}) {
    return (
        <g transform={`translate(${x}, ${y})`}>
            <path
                d="M 12 4 L 20 12 M 12 20 L 20 12 M 4 8 A 4 4 0 1 0 8 4 A 4 4 0 1 0 4 8 M 4 20 A 4 4 0 1 0 8 16 A 4 4 0 1 0 4 20"
                stroke="#374151"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="6" cy="6" r="2" fill="#6b7280"/>
            <circle cx="6" cy="18" r="2" fill="#6b7280"/>
        </g>
    );
}

// Панель управления с кнопками зон
function ZoneControlPanel({cutZones, onZoneClick}) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                minWidth: 180,
                maxWidth: 200,
            }}
        >
            <div
                style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#6b7280",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: 4
                }}
            >
                Зоны среза
            </div>

            {HAIR_ZONES.map((zone, index) => {
                const isCut = cutZones.includes(zone.id);
                return (
                    <motion.button
                        key={zone.id}
                        onClick={() => !isCut && onZoneClick(zone.id)}
                        disabled={isCut}
                        style={{
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 14px",
                            borderRadius: 10,
                            border: "none",
                            textAlign: "left",
                            fontSize: 13,
                            fontWeight: 500,
                            cursor: isCut ? "default" : "pointer",
                            overflow: "hidden",
                            transition: "all 0.2s ease",
                        }}
                        initial={false}
                        animate={{
                            background: isCut
                                ? "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)"
                                : "#f9fafb",
                            color: isCut ? "#065f46" : "#374151",
                            boxShadow: isCut
                                ? "0 2px 8px rgba(16, 185, 129, 0.2)"
                                : "0 1px 3px rgba(0,0,0,0.1)",
                        }}
                        whileHover={!isCut ? {
                            scale: 1.02,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                        } : {}}
                        whileTap={!isCut ? {scale: 0.98} : {}}
                    >
                        {/* Индикатор номера и статуса */}
                        <motion.div
                            style={{
                                width: 24,
                                height: 24,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 11,
                                fontWeight: 700,
                                flexShrink: 0,
                            }}
                            animate={{
                                background: isCut ? "#10b981" : zone.color,
                                color: "white",
                            }}
                        >
                            {isCut ? "✓" : index + 1}
                        </motion.div>

                        <span style={{flex: 1}}>{zone.name}</span>

                        {/* Прогресс-бар заполнения при срезе */}
                        {isCut && (
                            <motion.div
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: 3,
                                    background: "#10b981",
                                    borderRadius: "0 0 10px 10px",
                                }}
                                initial={{scaleX: 0}}
                                animate={{scaleX: 1}}
                                transition={{duration: 0.4, ease: "easeOut"}}
                            />
                        )}
                    </motion.button>
                );
            })}
        </div>
    );
}

// Контейнер для собранных образцов
function SampleContainer({cutZones}) {
    const progress = (cutZones.length / HAIR_ZONES.length) * 100;

    return (
        <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.3}}
            style={{
                marginTop: 20,
                padding: 16,
                borderRadius: 12,
                background: "linear-gradient(135deg, #fef3f2 0%, #fef7f6 100%)",
                border: "1px solid #fecaca",
            }}
        >
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12
            }}>
                <span style={{fontSize: 13, fontWeight: 600, color: "#991b1b"}}>
                    📋 Контейнер образцов
                </span>
                <span style={{fontSize: 12, color: "#9ca3af"}}>
                    {cutZones.length} / {HAIR_ZONES.length}
                </span>
            </div>

            {/* Прогресс-бар */}
            <div
                style={{
                    height: 8,
                    background: "#fee2e2",
                    borderRadius: 999,
                    overflow: "hidden",
                }}
            >
                <motion.div
                    style={{
                        height: "100%",
                        background: "linear-gradient(90deg, #f87171 0%, #dc2626 100%)",
                        borderRadius: 999,
                    }}
                    initial={{width: "0%"}}
                    animate={{width: `${progress}%`}}
                    transition={{duration: 0.4, ease: "easeOut"}}
                />
            </div>

            {/* Визуальные образцы (маленькие линии волос) */}
            <div style={{
                display: "flex",
                gap: 8,
                marginTop: 12,
                flexWrap: "wrap"
            }}>
                <AnimatePresence>
                    {cutZones.map((zoneId, index) => (
                        <motion.div
                            key={zoneId}
                            initial={{scale: 0, rotate: -180}}
                            animate={{scale: 1, rotate: 0}}
                            transition={{
                                delay: index * 0.1,
                                type: "spring",
                                stiffness: 200
                            }}
                            style={{
                                width: 40,
                                height: 4,
                                background: "#2a2a3a",
                                borderRadius: 2,
                                boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
                            }}
                        />
                    ))}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

// Главный компонент анимации среза волос
function HairCutAnimation({onComplete}) {
    const [cutZones, setCutZones] = useState([]);
    const [activeZone, setActiveZone] = useState(null);
    const [isCompleted, setIsCompleted] = useState(false);

    const handleZoneClick = (zoneId) => {
        if (cutZones.includes(zoneId)) return;

        setActiveZone(zoneId);

        setTimeout(() => {
            setCutZones((prev) => [...prev, zoneId]);
            setActiveZone(null);
        }, 100);
    };

    useEffect(() => {
        if (cutZones.length === HAIR_ZONES.length && !isCompleted) {
            setIsCompleted(true);
            setTimeout(() => {
                onComplete?.();
            }, 1000);
        }
    }, [cutZones, isCompleted, onComplete]);

    const allCut = cutZones.length === HAIR_ZONES.length;

    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            style={{
                marginTop: 20,
                padding: 20,
                borderRadius: 16,
                background: allCut
                    ? "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)"
                    : "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                border: `2px solid ${allCut ? "#86efac" : "#e5e7eb"}`,
                transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
        >
            {/* Инструкция */}
            <motion.div
                style={{
                    fontSize: 13,
                    color: "#6b7280",
                    marginBottom: 20,
                    textAlign: "center",
                    lineHeight: 1.5
                }}
                animate={{
                    opacity: allCut ? 0.5 : 1
                }}
            >
                Кликайте по подсвеченным зонам на голове или используйте кнопки справа.
                <br/>
                Соберите образцы со всех {HAIR_ZONES.length} зон для точного анализа.
            </motion.div>

            {/* Основная область с головой и контролами */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    gap: 32,
                    flexWrap: "wrap",
                }}
            >
                <div style={{flex: "0 0 auto"}}>
                    <HeadTopView
                        cutZones={cutZones}
                        activeZone={activeZone}
                        onZoneClick={handleZoneClick}
                    />
                </div>

                <ZoneControlPanel
                    cutZones={cutZones}
                    onZoneClick={handleZoneClick}
                />
            </div>

            {/* Контейнер с образцами */}
            <SampleContainer cutZones={cutZones}/>

            {/* Сообщение о завершении */}
            <AnimatePresence>
                {allCut && (
                    <motion.div
                        initial={{opacity: 0, y: -10}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0}}
                        transition={{delay: 0.4}}
                        style={{
                            marginTop: 16,
                            padding: "12px 16px",
                            background: "#d1fae5",
                            border: "1px solid #10b981",
                            borderRadius: 10,
                            fontSize: 14,
                            fontWeight: 600,
                            color: "#065f46",
                            textAlign: "center",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                        }}
                    >
                        <span style={{fontSize: 18}}>✨</span>
                        Отлично! Образцы со всех ключевых зон собраны корректно.
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// ═══════════════════════════════════════════════════════════════════
// PROGRESS INDICATOR
// ═══════════════════════════════════════════════════════════════════

function HairSampleProgress({stepIndex, totalSteps}) {
    const percent = ((stepIndex + 1) / totalSteps) * 100;

    return (
        <div
            style={{
                width: 120,
                minWidth: 120,
                alignSelf: "stretch",
                padding: 12,
                borderRadius: 16,
                background:
                    "linear-gradient(160deg, #eef2ff 0%, #fdf2ff 45%, #ecfdf3 100%)",
                border: "1px solid #e5e7eb",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                fontSize: 12,
            }}
        >
            <div style={{fontWeight: 600, fontSize: 13}}>Прядь готовности</div>
            <div style={{fontSize: 11, opacity: 0.8, lineHeight: 1.4}}>
                Чем выше заполняется прядь — тем аккуратнее пройден путь подготовки.
            </div>
            <div
                style={{
                    marginTop: 4,
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <div
                    style={{
                        width: 18,
                        height: 80,
                        borderRadius: 999,
                        border: "1px solid #9ca3af",
                        background: "#f9fafb",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column-reverse",
                    }}
                >
                    <motion.div
                        style={{
                            background:
                                "linear-gradient(180deg, #4f46e5 0%, #22c55e 100%)",
                        }}
                        initial={{height: "0%"}}
                        animate={{height: `${percent}%`}}
                        transition={{duration: 0.5, ease: "easeOut"}}
                    />
                </div>
            </div>
            <div
                style={{
                    marginTop: 4,
                    fontSize: 11,
                    textAlign: "center",
                    fontWeight: 500,
                }}
            >
                {Math.round(percent)}% пути пройдено
            </div>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN INSTRUCTIONS STEP COMPONENT
// ═══════════════════════════════════════════════════════════════════

export function InstructionsStep() {
    const {goNext, goPrev, addScore} = useGame();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [completedTasks, setCompletedTasks] = useState({});
    const [bonusApplied, setBonusApplied] = useState(false);
    const [hairCutDone, setHairCutDone] = useState(false);

    const currentStep = steps[currentStepIndex];

    const handleToggleTask = (taskId) => {
        const key = currentStep.id;
        setCompletedTasks((prev) => {
            const prevForStep = prev[key] || [];
            const isDone = prevForStep.includes(taskId);
            return {
                ...prev,
                [key]: isDone
                    ? prevForStep.filter((t) => t !== taskId)
                    : [...prevForStep, taskId],
            };
        });
    };

    const tasksDoneForCurrentStep =
        (completedTasks[currentStep.id] || []).length ===
        currentStep.tasks.length;

    const allConditionsMetForCurrentStep =
        currentStep.key === "cut"
            ? tasksDoneForCurrentStep && hairCutDone
            : tasksDoneForCurrentStep;

    const handleNextStep = () => {
        if (!allConditionsMetForCurrentStep) return;

        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex((i) => i + 1);
        } else {
            if (!bonusApplied) {
                addScore("science", 5);
                addScore("accuracy", 3);
                setBonusApplied(true);
            }
            goNext();
        }
    };

    const handlePrevStep = () => {
        if (currentStepIndex === 0) {
            goPrev();
        } else {
            setCurrentStepIndex((i) => Math.max(0, i - 1));
        }
    };

    const overallPercent = ((currentStepIndex + 1) / steps.length) * 100;

    return (
        <div>
            <h2>Как подготовиться к анализу волос</h2>
            <p style={{fontSize: 14, opacity: 0.85, marginBottom: 12}}>
                Три коротких шага, которые превращают анализ в точный инструмент.
                Проходя их, ты фактически "собираешь" свой образец.
            </p>

            {/* Верхний прогресс-трекер */}
            <div
                style={{
                    marginBottom: 16,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 13,
                    flexWrap: "wrap",
                }}
            >
                {steps.map((s, idx) => {
                    const active = idx === currentStepIndex;
                    const done = idx < currentStepIndex;
                    return (
                        <div
                            key={s.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                                opacity: done ? 0.6 : active ? 1 : 0.5,
                            }}
                        >
                            <motion.div
                                style={{
                                    width: 22,
                                    height: 22,
                                    borderRadius: "999px",
                                    border: active
                                        ? "2px solid #4f46e5"
                                        : "1px solid #d1d5db",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 12,
                                    fontWeight: 600,
                                }}
                                animate={{
                                    background: done
                                        ? "#4ade80"
                                        : active
                                            ? "#eef2ff"
                                            : "#f9fafb",
                                    color: done ? "#065f46" : "#111827",
                                }}
                                transition={{duration: 0.3}}
                            >
                                {done ? "✓" : idx + 1}
                            </motion.div>
                            <span style={{whiteSpace: "nowrap"}}>{s.title}</span>
                            {idx < steps.length - 1 && (
                                <div
                                    style={{
                                        width: 28,
                                        height: 1,
                                        background:
                                            idx < currentStepIndex ? "#4ade80" : "#e5e7eb",
                                        transition: "background 0.3s",
                                    }}
                                />
                            )}
                        </div>
                    );
                })}
                <div style={{marginLeft: "auto", fontSize: 12, opacity: 0.7}}>
                    Общий прогресс: {Math.round(overallPercent)}%
                </div>
            </div>

            {/* Основной блок */}
            <div
                style={{
                    display: "flex",
                    gap: 16,
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                }}
            >
                <motion.div
                    key={currentStepIndex}
                    initial={{opacity: 0, x: 20}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.3}}
                    style={{
                        flex: 1,
                        minWidth: 0,
                        padding: 14,
                        borderRadius: 16,
                        border: "1px solid #e5e7eb",
                        background: "#ffffff",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    }}
                >
                    <div style={{marginBottom: 8}}>
                        <div
                            style={{
                                fontSize: 13,
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                color: "#6b7280",
                                marginBottom: 4,
                            }}
                        >
                            Шаг {currentStepIndex + 1} из {steps.length}
                        </div>
                        <h3
                            style={{
                                margin: 0,
                                fontSize: 18,
                                lineHeight: 1.3,
                            }}
                        >
                            {currentStep.title}
                        </h3>
                        <div
                            style={{
                                fontSize: 14,
                                color: "#4b5563",
                                marginTop: 4,
                            }}
                        >
                            {currentStep.subtitle}
                        </div>
                    </div>

                    <p
                        style={{
                            fontSize: 14,
                            marginTop: 8,
                            marginBottom: 12,
                            color: "#374151",
                            lineHeight: 1.6,
                        }}
                    >
                        {currentStep.description}
                    </p>

                    {/* Анимация среза волос только на шаге "cut" */}
                    {currentStep.key === "cut" && (
                        <HairCutAnimation
                            onComplete={() => {
                                if (!hairCutDone) {
                                    setHairCutDone(true);
                                    addScore("accuracy", 2);
                                }
                            }}
                        />
                    )}

                    {/* Чек-лист задач */}
                    <div style={{marginTop: 12, marginBottom: 10}}>
                        {currentStep.tasks.map((task) => {
                            const isDone = (completedTasks[currentStep.id] || []).includes(
                                task.id
                            );
                            return (
                                <motion.button
                                    key={task.id}
                                    type="button"
                                    onClick={() => handleToggleTask(task.id)}
                                    style={{
                                        width: "100%",
                                        textAlign: "left",
                                        borderRadius: 999,
                                        padding: "8px 12px",
                                        marginBottom: 6,
                                        border: "none",
                                        fontSize: 13,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        color: "#111827",
                                        cursor: "pointer",
                                    }}
                                    animate={{
                                        background: isDone ? "#ecfdf3" : "#f9fafb",
                                        boxShadow: isDone
                                            ? "0 1px 3px rgba(34, 197, 94, 0.2)"
                                            : "0 1px 2px rgba(0,0,0,0.05)",
                                    }}
                                    whileHover={{scale: 1.01}}
                                    whileTap={{scale: 0.99}}
                                >
                                    <motion.span
                                        style={{
                                            width: 18,
                                            height: 18,
                                            borderRadius: "999px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: 11,
                                            color: "white",
                                            flexShrink: 0,
                                            fontWeight: 700,
                                        }}
                                        animate={{
                                            background: isDone ? "#22c55e" : "#d1d5db",
                                            border: isDone ? "none" : "2px solid #9ca3af",
                                        }}
                                    >
                                        {isDone ? "✓" : ""}
                                    </motion.span>
                                    <span>{task.label}</span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Акцент/подсказка */}
                    <div
                        style={{
                            fontSize: 12,
                            color: "#6b7280",
                            background: "#f9fafb",
                            borderRadius: 10,
                            padding: "8px 10px",
                            border: "1px dashed #e5e7eb",
                        }}
                    >
                        💡 {currentStep.accent}
                    </div>
                </motion.div>

                <HairSampleProgress
                    stepIndex={currentStepIndex}
                    totalSteps={steps.length}
                />
            </div>

            {/* Предупреждение, если шаг не завершён */}
            {!allConditionsMetForCurrentStep && (
                <motion.div
                    initial={{opacity: 0, y: -10}}
                    animate={{opacity: 1, y: 0}}
                    style={{
                        fontSize: 12,
                        color: "#b45309",
                        background: "#fffbeb",
                        borderRadius: 8,
                        padding: "6px 8px",
                        border: "1px solid #fbbf24",
                        marginTop: 12,
                    }}
                >
                    Заверши этот шаг полностью: отметь все пункты
                    {currentStep.key === "cut" ? " и собери образцы со всех зон" : ""} —
                    так мы убедимся, что образец будет качественным.
                </motion.div>
            )}

            {/* Навигация */}
            <div
                style={{
                    marginTop: 14,
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                }}
            >
                <button type="button" onClick={handlePrevStep}>
                    ← Назад
                </button>
                <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!allConditionsMetForCurrentStep}
                    style={{
                        opacity: allConditionsMetForCurrentStep ? 1 : 0.5,
                        cursor: allConditionsMetForCurrentStep ? "pointer" : "not-allowed",
                    }}
                >
                    {currentStepIndex === steps.length - 1
                        ? "Готово, перейти к лаборатории →"
                        : "Следующий шаг →"}
                </button>
            </div>
        </div>
    );
}